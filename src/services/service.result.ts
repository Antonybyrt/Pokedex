export class ServiceResult<T> {
    private constructor(
        public readonly success: boolean,
        public readonly data?: T,
        public readonly error?: string
    ) {}

    static success<T>(data?: T): ServiceResult<T> {
        return new ServiceResult<T>(true, data);
    }

    static failed<T>(error?: string): ServiceResult<T> {
        return new ServiceResult<T>(false, undefined, error);
    }

    isSuccess(): boolean {
        return this.success;
    }

    isFailed(): boolean {
        return !this.success;
    }

    getData(): T | undefined {
        return this.data;
    }

    getError(): string | undefined {
        return this.error;
    }
}

