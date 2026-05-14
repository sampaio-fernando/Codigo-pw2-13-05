import { Type, Transform } from "class-transformer";
import { IsNotEmpty, MinLength, Min, IsNumber, IsOptional, IsString } from "class-validator";

const toDecimalNumber = (value: unknown): unknown => {
    const normalizedValue: unknown = Array.isArray(value)
      ? (value as unknown[])[value.length - 1]
      : value;
  
    if (typeof normalizedValue === 'string') {
      return Number(normalizedValue.replace(',', '.'));
    }
  
    return normalizedValue;
  };

export class CreateProdutoDto{

    @IsNotEmpty({message: 'O campo nome é obrigatório'})
    @MinLength(5, {message: 'O nome deve ter no mínimo 5 caracteres'})
    nome!: string;

    @IsOptional()
    @IsString()
    descricao!: string;                                         


    @IsNumber({maxDecimalPlaces: 2}, {message: 'O valor deve ter no máximo duas casas decimais'})
    @Min(0.01, {message: 'O preço deve, no mínimo, ser R$ 0,01'})
    @Transform(({value }) =>  toDecimalNumber(value))
    @Type(() => Number)
    preco!: number;
}