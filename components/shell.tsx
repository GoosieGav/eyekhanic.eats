"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, createContext, useContext, useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  X,
  Check,
  Trash2,
} from "lucide-react";
import { products, instagram, type Product } from "@/lib/content";
import { Art, Star, Instagram } from "./art";

type Line = { id: string; size: string; count: number };
const routes = [
  ["/", "Home"],
  ["/gatherings", "Gatherings"],
  ["/our-story", "Our story"],
  ["/merch", "Merch"],
];
const key = "eyekhanic-bag-v2";
function readBag(): Line[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(saved)
      ? saved.filter(
          (row) =>
            row &&
            products.some(
              (p) =>
                p.id === row.id &&
                (p.sizes.length ? p.sizes.includes(row.size) : row.size === ""),
            ) &&
            Number.isSafeInteger(row.count) &&
            row.count > 0 &&
            row.count <= 10,
        )
      : [];
  } catch {
    return [];
  }
}
function Wordmark() {
  return (
    <Link href="/" className="logo" aria-label="EyeKhanic home">
      <Star size={41} />
      EyeKhanic
    </Link>
  );
}
function Navigation({ close }: { close?: () => void }) {
  const path = usePathname();
  return (
    <nav aria-label={close ? "Mobile" : "Main"}>
      {routes.map(([url, label]) => (
        <Link
          key={url}
          aria-current={
            path === url || (url !== "/" && path.startsWith(url + "/"))
              ? "page"
              : undefined
          }
          onClick={close}
          href={url}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
export function Panel({
  title,
  open,
  close,
  children,
  kind = "",
  returnTo,
}: {
  title: string;
  open: boolean;
  close: () => void;
  children: React.ReactNode;
  kind?: string;
  returnTo?: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(show) => {
        if (!show) close();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content
          className={"panel " + kind}
          aria-describedby={undefined}
          onCloseAutoFocus={(e) => {
            if (returnTo?.current) {
              e.preventDefault();
              returnTo.current.focus();
            }
          }}
        >
          <div className="between panelHead">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Close aria-label="Close" className="icon">
              <X />
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export function Counter({
  value,
  set,
  min = 1,
  max = 10,
  label,
}: {
  value: number;
  set: (n: number) => void;
  min?: number;
  max?: number;
  label: string;
}) {
  return (
    <div className="counter">
      <button
        aria-label={"Decrease " + label}
        disabled={value <= min}
        onClick={() => set(value - 1)}
        type="button"
      >
        <Minus size={16} />
      </button>
      <span aria-live="polite">{value}</span>
      <button
        aria-label={"Increase " + label}
        disabled={value >= max}
        type="button"
        onClick={() => set(value + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
const Context = createContext<{ add: (row: Line) => void; bag: Line[] }>({
  add: () => {},
  bag: [],
});
export function Shell({ children }: { children: React.ReactNode }) {
  const [bag, update] = useState<Line[]>([]);
  const [view, setView] = useState<
    "menu" | "bag" | "review" | "complete" | null
  >(null);
  const [temporary, setTemporary] = useState(false);
  const bagButton = useRef<HTMLButtonElement>(null),
    menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const load = () => update(readBag());
    load();
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);
  function save(items: Line[]) {
    update(items);
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      setTemporary(true);
    }
  }
  function add(row: Line) {
    const i = bag.findIndex(
      (item) => item.id === row.id && item.size === row.size,
    );
    save(
      i === -1
        ? [...bag, row]
        : bag.map((item, j) =>
            j === i
              ? { ...item, count: Math.min(10, item.count + row.count) }
              : item,
          ),
    );
    setView("bag");
  }
  const items = bag.map((row) => ({
    ...row,
    product: products.find((p) => p.id === row.id)!,
  }));
  const total = items.reduce(
    (acc, line) => acc + line.product.price * line.count,
    0,
  );
  const close = () => setView(null);
  return (
    <Context.Provider value={{ add, bag }}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="wrap mast">
          <Wordmark />
          <Navigation />
          <div className="tools">
            <a
              className="icon ig"
              href={instagram}
              aria-label="EyeKhanic on Instagram"
            >
              <Instagram />
            </a>
            <button
              className="bag"
              aria-label={
                "Shopping bag, " +
                bag.reduce((n, i) => n + i.count, 0) +
                " items"
              }
              ref={bagButton}
              onClick={() => setView("bag")}
              aria-haspopup="dialog"
            >
              <ShoppingBag size={20} />
              <span>Bag</span> ({bag.reduce((n, i) => n + i.count, 0)})
            </button>
            <button
              className="icon menu"
              ref={menuButton}
              onClick={() => setView("menu")}
              aria-label="Open menu"
              aria-haspopup="dialog"
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer>
        <div className="wrap">
          <div className="footerRow">
            <Wordmark />
            <a href={instagram}>
              <Instagram />
              @eyekhanic.co
            </a>
          </div>
          <div className="footerRow fine">
            <span>Chicago, Illinois</span>
            <span>Unofficial concept by ZAG Development</span>
          </div>
        </div>
      </footer>
      <Panel
        open={view === "menu"}
        close={close}
        title="Menu"
        returnTo={menuButton}
      >
        <Navigation close={close} />
        <a className="textlink" href={instagram}>
          <Instagram /> @eyekhanic.co
        </a>
      </Panel>
      <Panel
        open={!!view && view !== "menu"}
        close={close}
        returnTo={bagButton}
        title={
          view === "review"
            ? "Review order"
            : view === "complete"
              ? "Demo complete"
              : "Your bag"
        }
      >
        {view === "complete" ? (
          <div className="end">
            <Star size={64} />
            <h3>Thanks for trying the shop.</h3>
            <p>No order was placed and no payment was taken.</p>
            <button className="btn" onClick={close}>
              Done
            </button>
          </div>
        ) : !items.length ? (
          <div className="end">
            <Star size={60} />
            <h3>Your bag is empty.</h3>
            <Link href="/merch" className="btn" onClick={close}>
              Explore merch <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <>
            {items.map(({ product: p, size, count }, i) => (
              <div key={p.id + size} className="line">
                <div className="photo">
                  <Art id={p.id} alt="" sizes="100px" />
                </div>
                <div>
                  <strong>{p.name}</strong>
                  <p>
                    {p.color}
                    {size ? " / " + size : ""}
                  </p>
                  {view === "review" ? (
                    <p>Quantity {count}</p>
                  ) : (
                    <div className="inline">
                      <Counter
                        value={count}
                        label={p.name + " quantity"}
                        set={(n) =>
                          save(
                            bag.map((b, j) =>
                              i === j ? { ...b, count: n } : b,
                            ),
                          )
                        }
                      />
                      <button
                        aria-label={"Remove " + p.name}
                        className="icon"
                        onClick={() => save(bag.filter((_, j) => i !== j))}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  )}
                </div>
                <b>${p.price * count}</b>
              </div>
            ))}
            <div className="between total">
              <b>Subtotal</b>
              <b>${total}</b>
            </div>
            <p className="note">
              Shop preview only. No payment or shipment.
              {temporary ? " Bag changes will last until you reload." : ""}
            </p>
            {view === "bag" ? (
              <>
                <button className="btn wide" onClick={() => setView("review")}>
                  Review order <ArrowRight size={19} />
                </button>
                <Link className="secondary" href="/merch" onClick={close}>
                  Continue shopping
                </Link>
              </>
            ) : (
              <>
                <button
                  className="btn wide"
                  onClick={() => {
                    save([]);
                    setView("complete");
                  }}
                >
                  Complete demo order <Check size={18} />
                </button>
                <button className="secondary" onClick={() => setView("bag")}>
                  Edit bag
                </button>
              </>
            )}
          </>
        )}
      </Panel>
    </Context.Provider>
  );
}
export function Shop({ showcase = false }: { showcase?: boolean }) {
  const [active, select] = useState<Product | null>(null);
  const [size, choose] = useState("");
  const [quantity, set] = useState(1);
  const [photo, show] = useState("");
  const last = useRef<HTMLButtonElement>(null);
  const { add, bag } = useContext(Context);
  const max =
    10 - (bag.find((b) => b.id === active?.id && b.size === size)?.count || 0);
  const valid = active && (!active.sizes.length || size) && max > 0;
  return (
    <>
      <div className={showcase ? "goodsArt" : "posters shop"}>
        {products.map((p) => (
          <button
            key={p.id}
            className="poster"
            aria-haspopup="dialog"
            onClick={(e) => {
              last.current = e.currentTarget;
              select(p);
              show(p.id);
              choose("");
              set(1);
            }}
          >
            {showcase ? (
              <>
                <Art
                  id={p.id === "tote" ? "carry" : p.id}
                  alt={p.name}
                  sizes="(max-width:800px) 90vw, 550px"
                />
                <span className="peek">
                  <Plus size={21} />
                </span>
              </>
            ) : (
              <>
                <div className="photo">
                  <Art
                    id={p.id}
                    alt={p.name + " in " + p.color}
                    eager={p.id === "tote"}
                  />
                  <span className="peek">
                    <Plus size={21} />
                  </span>
                </div>
                <div className="between">
                  <h2>{p.name}</h2>
                  <b>${p.price}</b>
                </div>
                <p>{p.color}</p>
              </>
            )}
          </button>
        ))}
      </div>
      <Panel
        kind="product"
        title={active?.name || "Merch"}
        open={!!active}
        close={() => select(null)}
        returnTo={last}
      >
        {active && (
          <>
            <div className="photo">
              <Art
                id={photo}
                alt={
                  photo === "carry"
                    ? "Tote worn over one shoulder"
                    : active.name
                }
                sizes="440px"
              />
            </div>
            {active.id === "tote" && (
              <div className="options">
                {["tote", "carry"].map((id) => (
                  <button
                    key={id}
                    aria-pressed={photo === id}
                    onClick={() => show(id)}
                  >
                    {id === "tote" ? "Front" : "On shoulder"}
                  </button>
                ))}
              </div>
            )}
            <div className="between item">
              <b>{active.color}</b>
              <b>${active.price}</b>
            </div>
            <p>{active.description}</p>
            {active.sizes.length > 0 && (
              <fieldset>
                <legend>Size</legend>
                <div className="options">
                  {active.sizes.map((s) => (
                    <button
                      key={s}
                      aria-pressed={size === s}
                      onClick={() => {
                        choose(s);
                        set(1);
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}
            {max > 0 && (
              <div className="between item">
                <strong>Quantity</strong>
                <Counter
                  value={quantity}
                  set={set}
                  max={max}
                  label="quantity"
                />
              </div>
            )}
            <button
              disabled={!valid}
              className="btn wide"
              onClick={() => {
                add({ id: active.id, size, count: quantity });
                select(null);
              }}
            >
              {!max
                ? "Limit reached in bag"
                : valid
                  ? "Add to bag · $" + active.price * quantity
                  : "Choose a size"}
            </button>
          </>
        )}
      </Panel>
    </>
  );
}
