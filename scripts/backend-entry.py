"""Record the real Windows venv child PID, then run the unchanged backend."""
import json
import os
from pathlib import Path
import sys


receipt = Path(sys.argv.pop(1))
temporary_receipt = receipt.with_suffix('.tmp')
temporary_receipt.write_text(
    json.dumps({'processId': os.getpid(), 'pythonPath': sys.executable}),
    encoding='utf-8',
)
temporary_receipt.replace(receipt)
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from opc_workbench.server import main

main()
