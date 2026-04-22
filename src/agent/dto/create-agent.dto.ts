import { IsNotEmpty, IsString } from "class-validator";

export class CreateAgentDto {
    @IsString()
    @IsNotEmpty()
    prompt : string;

    @IsString()
    @IsNotEmpty()
    email : string;
}
