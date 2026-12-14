import { experiment } from "./experiments";
self.onmessage = ({ data }) => {
  try {
    self.postMessage(experiment(data.kind, data.input));
  } catch (e) {
    self.postMessage([
      { title: "Girdiyi düzenle", body: (e as Error).message },
    ]);
  }
};
