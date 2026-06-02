import { IsString, IsUrl, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateInstanceDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsUrl()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsNotEmpty()
  apiKey: string;

  @IsString()
  @IsOptional()
  sentinelUrl?: string;

  @IsString()
  @IsOptional()
  sentinelToken?: string;
}

export class UpdateInstanceDto {
  @IsString()
  name?: string;

  @IsString()
  @IsUrl()
  url?: string;

  @IsString()
  apiKey?: string;

  @IsString()
  @IsOptional()
  sentinelUrl?: string;

  @IsString()
  @IsOptional()
  sentinelToken?: string;
}