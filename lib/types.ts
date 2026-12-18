export type Gathering = {
 id:string; title:string; category:string; venue:string; area:string;
 start:string; end?:string; image:string; description:string; menu:string[];
 capacity:number; published:boolean; potluck?:boolean; source?:string; collaborator?:string; agenda?:string[]
}
export type Guest = {id:string,eventId:string,name:string,email:string,quantity:number,dietary:string,access:string,dish?:string,category?:string,dishNotes?:string,contribution?:boolean,status:'confirmed'|'waitlist',seed?:boolean}
export type Inquiry = {id:string; type:string; name:string; email:string; organization:string; date:string; attendance:string; location:string; message:string; read?:boolean}
export type Demo = {guests:Guest[], saved:string[], events:Gathering[], subscribers:string[], inquiries:Inquiry[]}
