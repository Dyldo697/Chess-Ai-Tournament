
let worker = null;
let readyPromise = null;
let currentSearch = null;

export function createEngine() {
  if (worker) {
    return { ready: readyPromise, getBestMove, stopEngine };
  }

  worker = new Worker(
    new URL("../stockfish/stockfish-19-lite-single.js", import.meta.url)
  );

  readyPromise = new Promise((resolve, reject) => {
    worker.onmessage = (event) => {
      const message = String(event.data).trim();

      if (message === "uciok") {
        worker.postMessage("isready");
      }

      if (message === "readyok") {
        resolve(true);
      }

      if (message.startsWith("bestmove ")) {
        if (currentSearch) {
          currentSearch.resolve(message.split(" ")[1]);
          currentSearch = null;
        }
      }
    };

    worker.onerror = (error) => {
      reject(error);
      if (currentSearch) {
        currentSearch.reject(error);
        currentSearch = null;
      }
    };

    worker.postMessage("uci");
  });

  return { ready: readyPromise, getBestMove, stopEngine };
}

async function getBestMove(fen, depth = 12) {
  if (!worker) {
    throw new Error("Create the engine first.");
  }

  if (currentSearch) {
    throw new Error("An engine search is already running.");
  }

  await readyPromise;

  return new Promise((resolve, reject) => {
    currentSearch = { resolve, reject };

    worker.postMessage(`position fen ${fen}`);
    worker.postMessage(`go depth ${depth}`);
  });
}

function stopEngine() {
  if (worker) {
    worker.postMessage("stop");
    worker.terminate();
    worker = null;
    readyPromise = null;

    if (currentSearch) {
      currentSearch.reject(new Error("Engine stopped."));
      currentSearch = null;
    }
  }
}
