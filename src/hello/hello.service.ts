import { Injectable } from '@nestjs/common';

@Injectable()
export class HelloService {

    getHellow(): string{
        return "Hello World!";
    }

    getHelloWithName(name:string): string{
        return `Hello ${name}!`;
    }


}
