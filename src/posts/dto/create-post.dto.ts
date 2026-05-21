import { IsBoolean, IsNotEmpty, IsNumber, MaxLength, IsString } from "class-validator";

export class CreatePostDto {
 @IsString({ message: 'Título deve ser uma string' })
 @MaxLength(255, { message: 'Título deve ter no máximo 255 caracteres' })
 @IsNotEmpty({ message: 'Título não pode ser vazio' })
 title!: string

 @IsString({ message: 'Conteúdo deve ser uma string' })
 @MaxLength(5000, { message: 'Conteúdo deve ter no máximo 5000 caracteres' })
 @IsNotEmpty({ message: 'Conteúdo não pode ser vazio' })
 content!: string;

 @IsNumber({}, { message: 'authorId deve ser um número' })
 @IsNotEmpty({ message: 'authorId não pode ser vazio' })
 authorId!: number;

 @IsBoolean({ message: 'published deve ser um booleano' })
 @IsNotEmpty({ message: 'published não pode ser vazio' })
 published!: boolean;
}
