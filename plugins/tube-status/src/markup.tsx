import { type TflLine, primaryStatus } from "./tfl";

const SHOWN_LINE_IDS = ["central", "dlr", "elizabeth"];

export function renderTubeStatusMarkup(lines: TflLine[]): string {
  const filtered = lines.filter((l) => SHOWN_LINE_IDS.includes(l.id));
  return String(<TubeStatusMarkup lines={filtered} />);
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
                <span class="content">{line.name}</span>
              </div>
              <div class="column">
                <span class="content">{isGood ? "Good service" : description}</span>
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
