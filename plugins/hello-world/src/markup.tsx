export function renderHelloWorldMarkup(): string {
  return String(<HelloWorldMarkup />);
}

function HelloWorldMarkup() {
  return (
    <>
      <div class="layout">
        <div class="columns">
          <div class="column">
            <div class="markdown">
              <div class="content content--center">Hello, World!</div>
            </div>
          </div>
        </div>
      </div>
      <div class="title_bar">
        <span class="title">Hello World</span>
        <span class="instance"></span>
      </div>
    </>
  );
}
