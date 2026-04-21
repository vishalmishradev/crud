import { Module } from '@nestjs/common';
import { HelloModule } from './hello/hello.module';
import { UserModule } from './user/user.module';
import { PostsModule } from './posts/posts.module';


@Module({
  imports: [ HelloModule, UserModule, PostsModule],
})
export class AppModule {}
