export function renderHelloWorldMarkup(): string {
  return String(<HelloWorldMarkup />);
}

function HelloWorldMarkup() {
  return (
    <div class="screen">
      <div class="view view--full">
        <div class="layout layout--col layout--center">
          <span class="content content--xlarge">Hello</span>
        </div>
        <div class="title_bar">
          <img class="image" src="" />
          <span class="title">Hello World</span>
          <span class="instance"></span>
        </div>
      </div>
    </div>
  );
}
