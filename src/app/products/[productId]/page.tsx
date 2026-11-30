export default async function ProductDetailPage({params}:{params:Promise<{productId: string}>;}){

    const productId = (await params).productId
    return (
        <h1>Product {productId} Detail Page</h1>
    )
}