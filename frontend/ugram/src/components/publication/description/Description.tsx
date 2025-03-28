interface Props {
    description: string;
}

function Description(props: Props) {
    return(
        <>
            <div className={"text-amber-50 text-lg"}>
                {props.description}
            </div>
        </>
    );
}

export { Description };