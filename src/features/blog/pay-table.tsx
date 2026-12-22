import { naira } from "@/lib/money";
import { payslip } from "@/lib/payroll";
import styles from "./article-body.module.css";

/** What different salaries take home, from the same sums as the calculator on the home page. */
export function PayTable({ salaries }: { salaries: number[] }) {
  return (
    <div className={styles.table} role="region" aria-label="PAYE by salary" tabIndex={0}>
      <table>
        <thead>
          <tr>
            {["Monthly pay", "Pension", "NHF", "PAYE", "Take home"].map((name) => (
              <th key={name} style={{ textAlign: "right" }}>
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {salaries.map((salary) => {
            const { gross, pension, nhf, paye, net } = payslip(salary);
            return (
              <tr key={salary}>
                {[gross, pension, nhf, paye, net].map((amount, i) => (
                  <td key={i} style={{ textAlign: "right" }}>
                    {naira(amount)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
