export class BaseApi {
    private readonly BASE_URL: string = "https://ui20251201142655-ardvabhbacgrhgbg.spaincentral-01.azurewebsites.net/";

    getUrl(endpoint: string): string {
        return `${this.BASE_URL}${endpoint}`;
    }

    getDefaultHeaders(): HeadersInit {
        return {
            "Content-Type": "application/json",
            "Accept": "application/json"
        };
    }
}
