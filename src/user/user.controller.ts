import { Body, Controller, Get, HttpCode, Param, Post, Req, Res } from '@nestjs/common';
import { UserService } from './user.service';
import { createUserDto } from 'src/dto/user_dto';
import { Response } from 'express';
import { user_number } from 'src/types/user';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get("/:number")
  async getUser(@Param('number') number: user_number, @Res() response: Response) {
    try {
      const user = await this.userService.find(number)

      return response.status(200).json({msg: "user found successfully", data: { user }})
    } catch(error) {
      return response.status(404).json({msg: "user not found", data: { error }})
    }
  }


  @Post("/")
  async createUser(@Body() dto: createUserDto, @Res() response: Response) {
    try {
      const user = await this.userService.register(dto.pub_key)
      console.log(user)
      return response.status(201).json({msg: "user created successfully", data: { user }})
    } catch (error) {
      return response.status(500).json({msg: "Something went wrong", data: { error }})
    }
  }
}
