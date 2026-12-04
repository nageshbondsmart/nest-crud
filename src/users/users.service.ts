import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {

    constructor(@InjectRepository(User)
    private readonly userRepository: Repository<User>,
    ) { }

    async createUser(name: string, email: string) {

        //if name is less than 3 length
        if (name.length < 3) {
            throw new BadRequestException('Name must be atleast 3 Character');
        }

        //logic to check email already exist
        const existingUser = await this.userRepository.findOneBy({ email });
        if (existingUser) {
            throw new ConflictException('Email already exists');
        }


        const user = this.userRepository.create({
            name, email,
        });
        return this.userRepository.save(user);
    }

    async findAll() {
        return this.userRepository.find({
            order: {
                id: 'ASC',
            }
        });
    }

    async findOne(id: number) {
        const user = await this.userRepository.findOneBy({ id });
        if (!user) {
            throw new NotFoundException('user not found');
        }
        return user;
    }

    async update(id: number, updateUserDto: UpdateUserDto) {
        await this.userRepository.update(id, updateUserDto);

        return this.userRepository.findOneBy({ id });
    }

    async remove(id: number) {
        await this.userRepository.delete(id);

        return {
            message: 'User deleted successfully',
        };
    }

    async searchUsers(name: string) {
        return this.userRepository
            .createQueryBuilder('user')
            .where('user.name ILIKE :name', {
                name: `%${name}%`
            })
            .getMany();
    }


}
