type SampleProps = {
    name: string;
}

export default function Sample2({name}:SampleProps){
    return (
        <h1>Hello {name}</h1>
    )
}