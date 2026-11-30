type ShowNameProps = {
    name:string,
    age?: string
}

export default function ShowName({name,age}:ShowNameProps){
// export default function ShowName({name,age}:{name:string, age:string}){
    return (
        <h1>Hello {name}</h1>
    )
}