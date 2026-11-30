export default async function BlogDetail({params}:{params:Promise<{blogId: string}>;}){
    const blogId = (await params).blogId
    return (
        <h1>Blog {blogId} detail page</h1>
    )
}