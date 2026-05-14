import isBoolean from "validator/lib/isBoolean";
import { CreateProdutoDto } from "./create-produto.dto";
import {IsBoolean, IsNotEmpty} from "class-validator";
import { Type } from "class-transformer";

export class UpdateProdutoDto extends CreateProdutoDto{

    @IsBoolean()
    @IsNotEmpty({message: 'O campo ativo é obrigatório'})
    @Type(() => Boolean)
    ativo!: boolean;
}