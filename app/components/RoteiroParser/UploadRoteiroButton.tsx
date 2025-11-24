import { styled } from "@mui/material/styles";
import Button from "@mui/material/Button";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import * as XLSX from "xlsx";

const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});

export default function InputFileUpload() {
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedExtensions = [".xls", ".xlsx"];
    const fileExtension = file.name
      .toLowerCase()
      .slice(file.name.lastIndexOf("."));
    if (!allowedExtensions.includes(fileExtension)) {
      alert("Por favor, selecione apenas arquivos Excel (.xls ou .xlsx)");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const data = new Uint8Array(e.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });

      // Assume que há apenas uma planilha
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      // Converte para array de objetos (cada objeto é uma linha, chaves são os cabeçalhos)
      const rows = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
      // rows[0] é o cabeçalho, rows[1...] são os dados

      // Para DataGrid do MUI, geralmente queremos um array de objetos:
      const [header, ...dataRows] = rows;
      const tableData = dataRows.map((row, idx) =>
        Object.fromEntries(header.map((col, i) => [col, row[i]]))
      );

      console.log("Dados para DataGrid:", tableData);
      // Aqui você pode salvar tableData no estado para usar no DataGrid
    };
    reader.readAsArrayBuffer(file);
  };

  return (
    <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}
    >
      Upload files
      <VisuallyHiddenInput
        type="file"
        onChange={handleFileChange}
        accept=".xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      />
    </Button>
  );
}
