function salvarBackupAutomaticoNaPlanilha(ss, payload) {
  if (!payload || !payload.autoBackup) return;
  const sheetName = "_Backups_Auto";
  let sh = ss.getSheetByName(sheetName);
  if (!sh) {
    sh = ss.insertSheet(sheetName);
    sh.appendRow(["Data_Hora_Servidor", "Aluno_Ativo", "Criado_Em_Cliente", "Snapshot_JSON"]);
    sh.setColumnWidths(1, 3, 210);
    sh.setColumnWidth(4, 120);
  }
  const ab = payload.autoBackup;
  const alunoNome = (ab.state && ab.state.profile && ab.state.profile.name) || ab.activeStudentId || "Desconhecido";
  sh.insertRowAfter(1);
  sh.getRange(2, 1, 1, 4).setValues([[
    new Date(),
    alunoNome,
    ab.createdAtLabel || new Date().toLocaleString("pt-BR"),
    JSON.stringify(ab)
  ]]);

  const maxRows = 31;
  if (sh.getLastRow() > maxRows) {
    sh.deleteRows(maxRows + 1, sh.getLastRow() - maxRows);
  }
}
