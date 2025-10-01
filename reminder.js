#!/usr/bin/env node
import axios from "axios";
import chalk from "chalk";
import { Command } from "commander";
import dayjs from "dayjs";

const program = new Command();

program
  .command("reminder <token> <apiUrl>")
  .description("Tampilkan daftar reminder task dari Laravel backend")
  .addArgument("<page>", "Nomor halaman", "1")
  .action(async (token, apiUrl) => {
    try {

      const res = await axios.get(apiUrl, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const {data} = res.data;
      const tasks = data;

      if (tasks.length === 0) {
        console.log(chalk.yellow("Tidak ada reminder task 🎉"));
        return;
      }

      console.log(chalk.green("📌 Reminder Task - Deadline Besok:"));
      tasks.forEach((task, idx) => {
        console.log(
          `${chalk.cyan(idx + 1 + ".")} ${chalk.bold(task.title)}\n` +
          `   📅 Due: ${chalk.yellow(dayjs(task.due_date).format('DD/MM/YYYY'))}\n` +
          `   ✅ Status: ${task.isDone ? chalk.green("Selesai") : chalk.red("Belum Selesai")}\n`
        );
      });
    } catch (err) {
      console.error(chalk.red("Gagal mengambil data dari server: "), err.message);
    }
  });

program.parse(process.argv);
