import { Injectable, NotFoundException } from '@nestjs/common';
import { Post } from './interfaces/post.interface';

@Injectable()
export class PostsService {
    private posts:Post[] = [
        {
            id:1,
            title:'First',
            content:'First post content',
            authorName:'John Doe',
            createdAt:new Date(),
            updatedAt:new Date(),

        }
    ];

    findAll():Post[]{
        return this.posts;
    }

    findOne(id:number): Post{
        const singlePost = this.posts.find(post=>post.id === id);
        if(!singlePost){
            throw new NotFoundException(`Post with id ${id} not found`);
        }
        return singlePost;
    }

    create(createPostData: Omit<Post, 'id' | 'createdAt'>): Post {
    const newPost: Post = {
        id: this.getNextId(),
        ...createPostData,
        createdAt: new Date(),
    };

    this.posts.push(newPost);
    return newPost;
}

private getNextId(): number {
    return this.posts.length > 0
        ? Math.max(...this.posts.map(post => post.id)) + 1
        : 1;
}

update(id:number, updatePostData: Partial<Omit<Post, 'id' | 'cretedAt'>>): Post{
    const currentPostIndexToEdit = this.posts.findIndex(post => post.id === id);

    if(currentPostIndexToEdit === -1){
        throw new NotFoundException(`Post with id ${id} not found`);
    }

    this.posts[currentPostIndexToEdit] = {
        ...this.posts[currentPostIndexToEdit],
        ...updatePostData,
        updatedAt: new Date(),
    };
    return this.posts[currentPostIndexToEdit];
}

remove(id:number):{message:string}{
    const currentPostToDeleteIndex = this.posts.findIndex(post => post.id === id);

    if(currentPostToDeleteIndex === -1){
        throw new NotFoundException(`Post with id ${id} not found`);
    }       
    this.posts.splice(currentPostToDeleteIndex, 1);             
    return {message: `Post with id ${id} has been deleted`}
}

}
