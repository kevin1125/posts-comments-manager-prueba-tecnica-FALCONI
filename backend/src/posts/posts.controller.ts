import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';

import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';

@Controller('posts')
export class PostsController {

  constructor(
    private readonly postsService: PostsService,
  ) {}

  @Get()
  findAll() {
    return this.postsService.findAll();
  }

  @Get(':id')
  findOne(
    @Param('id') id: string,
  ) {
    return this.postsService.findOne(id);
  }

  @Post()
  create(
    @Body() dto: CreatePostDto,
  ) {
    return this.postsService.create(dto);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() dto: CreatePostDto,
  ) {
    return this.postsService.update(id, dto);
  }

  @Delete(':id')
  remove(
    @Param('id') id: string,
  ) {
    return this.postsService.remove(id);
  }

  @Post('bulk')
  bulkCreate(
    @Body() posts: CreatePostDto[],
  ) {
    return this.postsService.bulkCreate(posts);
  }
}