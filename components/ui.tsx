'use client'
import * as Dialog from '@radix-ui/react-dialog'
import {X} from 'lucide-react'
import {type ReactNode,useRef} from 'react'
export function Modal({title,open,onClose,children,className=''}:{title:string,open:boolean,onClose:()=>void,children:ReactNode,className?:string}){
 const previous=useRef<HTMLElement|null>(null)
 return <Dialog.Root open={open} onOpenChange={v=>{if(!v)onClose()}}><Dialog.Portal>
 <Dialog.Overlay className="shade"/>
 <Dialog.Content className={'modal '+className} aria-describedby={undefined} onOpenAutoFocus={e=>{previous.current=document.activeElement as HTMLElement;e.preventDefault();(e.target as HTMLElement).focus()}} onCloseAutoFocus={e=>{e.preventDefault();previous.current?.focus()}}>
 <div className="modal-head"><Dialog.Title>{title}</Dialog.Title><Dialog.Close className="icon" aria-label="Close"><X/></Dialog.Close></div>{children}
 </Dialog.Content></Dialog.Portal></Dialog.Root>
}
