import { Button } from "@material-tailwind/react";
interface Props {
    text: string;
    size?: 'sm' | 'md' | 'lg';

}
function UButton(props : Props) {
    return (
        <>
            <Button size={props.size? props.size : 'md'}>{props.text}</Button>
        </>
    );
}

export { UButton }