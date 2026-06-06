import { type TflLine, primaryStatus } from "./tfl";

export function renderTubeStatusMarkup(lines: TflLine[]): string {
  return String(<TubeStatusMarkup lines={lines} />);
}

function TubeStatusMarkup({ lines }: { lines: TflLine[] }) {
  return (
    <>
      <div class="layout layout--col">
        {lines.map((line) => {
          const { description, isGood } = primaryStatus(line);
          return (
            <div class="columns">
              <div class="column">
                <span class="label">{line.name}</span>
              </div>
              <div class="column">
                <span class="label">{isGood ? "Good service" : description}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div class="title_bar">
        <span class="title">Tube Status</span>
        <span class="instance">TfL</span>
      </div>
    </>
  );
}
