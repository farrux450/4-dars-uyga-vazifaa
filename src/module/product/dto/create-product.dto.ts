import { ApiProperty } from "@nestjs/swagger";

export class CreateProductDto {
        @ApiProperty({ example: "laptop" })
        title: string;

        @ApiProperty({ example: "laptop yaxshi" })
        description: string;

        @ApiProperty({ example: 600 })
        price: number;
}
