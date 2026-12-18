import { useCompilationResultContext } from "../context/compilationResultContext";
import { useLoadingContext } from "../context/loadingContext";
import OutputViewFailure from "./OutputViewFailure";
import OutputViewSuccess from "./OutputViewSuccess";

const OutputView = () => {
  const { compilationResult } = useCompilationResultContext();
  const { isLoading, serverStatus } = useLoadingContext();

  if (isLoading) {
    return (
      <p className="text-sm text-muted">
        {serverStatus === "waking"
          ? "Waking up the server. The first run can take ~30s."
          : "Compiling…"}
      </p>
    );
  }

  if (compilationResult == null) {
    return <p className="text-sm text-muted">Press Compile to see output.</p>;
  }

  return compilationResult.success ? (
    <OutputViewSuccess result={compilationResult} />
  ) : (
    <OutputViewFailure result={compilationResult} />
  );
};

export default OutputView;
