import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Post } from './schemas/post.schema';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostsService {

  constructor(
    @InjectModel(Post.name)
    private postModel: Model<any>,
  ) {}

  async findAll() {
    return this.postModel.find();
  }

  async findOne(id: string) {
    const post = await this.postModel.findById(id);

    if (!post) {
      throw new NotFoundException('Post no encontrado');
    }

    return post;
  }

  async create(dto: CreatePostDto) {
    return this.postModel.create(dto);
  }

  async update(id: string, dto: CreatePostDto) {
    return this.postModel.findByIdAndUpdate(
      id,
      dto,
      { new: true },
    );
  }

  async remove(id: string) {
    return this.postModel.findByIdAndDelete(id);
  }

  async bulkCreate(posts: CreatePostDto[]) {
    return this.postModel.insertMany(posts);
  }
}