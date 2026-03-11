import { IsString , IsOptional , MinLength , MaxLength} from "class-validator";

export class UpdateCategoryDto {
    @IsString()
    @MinLength(3)
    @MaxLength(50)
    @IsOptional()
    name?: string;

    @IsString()
    @IsOptional()
    @MaxLength(255)
    description?: string;
}