import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface BlogPost {
    id: bigint;
    title: string;
    affiliateLinks: Array<AffiliateLink>;
    body: string;
    publishedAt: bigint;
}
export interface TransformationOutput {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface UsageRecord {
    usedAt: bigint;
    userId: Principal;
    toolType: AiToolType;
    stripeSessionId: string;
    priceInCents: bigint;
}
export interface RevenueStats {
    totalProductSalesRevenue: bigint;
    totalSubscriptionRevenue: bigint;
    totalPayPerUseRevenue: bigint;
}
export interface http_header {
    value: string;
    name: string;
}
export interface Transaction {
    id: bigint;
    userId: Principal;
    description: string;
    amountInCents: bigint;
    occurredAt: bigint;
    category: TransactionCategory;
}
export interface http_request_result {
    status: bigint;
    body: Uint8Array;
    headers: Array<http_header>;
}
export interface ShoppingItem {
    productName: string;
    currency: string;
    quantity: bigint;
    priceInCents: bigint;
    productDescription: string;
}
export interface AffiliateLink {
    url: string;
    linkLabel: string;
}
export interface TransformationInput {
    context: Uint8Array;
    response: http_request_result;
}
export interface UserSubscriptionPublic {
    status: SubscriptionStatus;
    stripeSubscriptionId: string;
    userId: Principal;
    monthlyAiCallCount: bigint;
    periodStart: bigint;
}
export type StripeSessionStatus = {
    __kind__: "completed";
    completed: {
        userPrincipal?: string;
        response: string;
    };
} | {
    __kind__: "failed";
    failed: {
        error: string;
    };
};
export interface StripeConfiguration {
    allowedCountries: Array<string>;
    secretKey: string;
}
export interface Purchase {
    userId: Principal;
    productId: bigint;
    purchasedAt: bigint;
    stripeSessionId: string;
}
export interface Product {
    id: bigint;
    title: string;
    description: string;
    priceInCents: bigint;
    fileKey: ExternalBlob;
}
export enum AiToolType {
    extractKeywords = "extractKeywords",
    summarize = "summarize"
}
export enum SubscriptionStatus {
    active = "active",
    cancelled = "cancelled",
    inactive = "inactive"
}
export enum TransactionCategory {
    payPerUse = "payPerUse",
    subscription = "subscription",
    productSale = "productSale"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    activateSubscription(stripeSessionId: string): Promise<void>;
    adminCreateProduct(title: string, description: string, priceInCents: bigint, fileKey: ExternalBlob): Promise<Product>;
    adminGenerateBlogPost(topic: string): Promise<string>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    confirmProductPurchase(productId: bigint, stripeSessionId: string): Promise<ExternalBlob>;
    createAiToolCheckout(toolType: AiToolType, successUrl: string, cancelUrl: string): Promise<string>;
    createCheckoutSession(items: Array<ShoppingItem>, successUrl: string, cancelUrl: string): Promise<string>;
    createProduct(title: string, description: string, priceInCents: bigint, fileKey: ExternalBlob): Promise<Product>;
    createProductCheckout(productId: bigint, successUrl: string, cancelUrl: string): Promise<string>;
    createSubscriptionCheckout(successUrl: string, cancelUrl: string): Promise<string>;
    enhanceText(text: string): Promise<string>;
    extractKeywords(text: string, stripeSessionId: string, successUrl: string, cancelUrl: string): Promise<string>;
    generateBlogPost(topic: string): Promise<BlogPost>;
    getBlogPost(id: bigint): Promise<BlogPost | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyPurchases(): Promise<Array<Purchase>>;
    getMySubscription(): Promise<UserSubscriptionPublic | null>;
    getMyUsageHistory(): Promise<Array<UsageRecord>>;
    getProduct(id: bigint): Promise<Product | null>;
    getRecentTransactions(limit: bigint): Promise<Array<Transaction>>;
    getRevenueStats(): Promise<RevenueStats>;
    getStripeSessionStatus(sessionId: string): Promise<StripeSessionStatus>;
    isCallerAdmin(): Promise<boolean>;
    isStripeConfigured(): Promise<boolean>;
    listBlogPosts(): Promise<Array<BlogPost>>;
    listProducts(): Promise<Array<Product>>;
    setStripeConfiguration(config: StripeConfiguration): Promise<void>;
    summarizeText(text: string, stripeSessionId: string, successUrl: string, cancelUrl: string): Promise<string>;
    transform(input: TransformationInput): Promise<TransformationOutput>;
    transformAdmin(input: TransformationInput): Promise<TransformationOutput>;
    transformBlog(input: TransformationInput): Promise<TransformationOutput>;
    transformPayPerUse(input: TransformationInput): Promise<TransformationOutput>;
    transformStore(input: TransformationInput): Promise<TransformationOutput>;
    transformSubscription(input: TransformationInput): Promise<TransformationOutput>;
}
