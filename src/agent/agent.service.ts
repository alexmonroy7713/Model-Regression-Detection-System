import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OpenAI } from 'openai';
import { CreateAgentDto } from './dto/create-agent.dto';

@Injectable()
export class AgentService {
  private readonly openai: OpenAI;
  private readonly deploymentName: string;

  constructor(private readonly configService: ConfigService) {
    const endpoint = this.configService.get<string>('AZURE_OPENAI_ENDPOINT');
    const apiKey = this.configService.get<string>('AZURE_OPENAI_API_KEY');
    const deploymentName = this.configService.get<string>('AZURE_OPENAI_DEPLOYMENT');

    if (!endpoint || !apiKey || !deploymentName) {
      throw new Error('Faltan variables de entorno de Azure OpenAI');
    }

    this.deploymentName = deploymentName;
    this.openai = new OpenAI({
      baseURL: endpoint,
      apiKey,
    });
  }

  async create(createAgentDto: CreateAgentDto) {
    const completion = await this.openai.chat.completions.create({
      messages: [
        { role: 'developer', content: createAgentDto.prompt },
        { role: 'user', content: createAgentDto.email },
      ],
      model: this.deploymentName,
      response_format: { type: 'json_object' },
      store: true,
    });

    return JSON.parse( completion.choices[0].message.content ?? '{}' ) as { category: string };
  }
}