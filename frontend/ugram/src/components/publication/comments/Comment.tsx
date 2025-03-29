interface Props {
  author: string;
  content: string;
}

function Comment(props: Props) {
  return (
    <>
      <div className={"flex flex-col gap-0.5 text-normal"}>
        <span className={"text-xs text-gray-600"}>by {props.author}</span>
        <span className={"text-md"}>{props.content}</span>
      </div>
    </>
  );
}

export { Comment };
