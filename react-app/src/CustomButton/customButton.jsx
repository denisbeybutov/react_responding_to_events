export default function CustomButton(props)  {
    let {label, onPress} = props;

    return (
        <button onClick={onPress}>
            {label}
        </button>
    )
}