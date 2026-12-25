function Header(props) {
    return (
        <div>
            <h1 className="text-3xl font-medium">Hello {props.name}</h1>
            <p>Welcome to your Bucketlist tracker...!</p>
        </div>
    )
}
export default Header