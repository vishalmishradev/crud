export interface Post{
    id:number;
    title:string;
    content:string;
    authorName:string;
    cretedAt:Date;
    updatedAt?:Date;

    
}