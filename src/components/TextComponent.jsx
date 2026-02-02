const TextComponent = function (props) {
  console.log("sto verificando se il props funziona", props);
  return <h4 className={props.characteristich}>{props.text}</h4>;
};
export default TextComponent;
