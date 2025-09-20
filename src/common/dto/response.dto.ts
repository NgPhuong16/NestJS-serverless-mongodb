import { getRequestId } from '@/utils/serverless-request';

export interface AppMetadata {
  // Example: { page: 1, take: 10, total: 42 }
  [key: string]: any;
}

export class ResponseDto<T = any> {
  success: boolean;
  message: string;
  data: T | T[];
  metadata?: AppMetadata;
  requestId?: string;

  constructor(params: {
    success?: boolean;
    message?: string;
    data: T | T[];
    metadata?: AppMetadata;
  }) {
    this.success = params.success ?? true;
    this.message = params.message ?? '';
    this.data = params.data;
    if (params.metadata !== undefined) {
      this.metadata = params.metadata;
    }
    this.requestId = getRequestId();
  }
}
