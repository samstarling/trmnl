export function renderHelloWorldMarkup(): string {
  return String(<HelloWorldMarkup />);
}

function HelloWorldMarkup() {
  return (
    <div class="screen">
      <div class="view view--full">
        <div class="layout">
          <div class="columns">
            <div class="column">
              <div class="markdown">
                <span class="title">Hello, World!</span>
              </div>
            </div>
          </div>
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
