"use client"

import { useRef, useState, useEffect } from 'react'

interface BillRecord {
  month: string
  netElectricity: string
  finalBill: string
}

interface CalcResult {
  impop: number
  imppk: number
  expop: number
  exppk: number
  netop: number
  netpk: number
  totalOP: number
  totalPK: number
  netElectricity: number
  finalBill: number
}

function buildShareText(result: CalcResult, month: string) {
  const netLabel  = result.netElectricity < 0 ? '✓ Credit'        : '✗ Debit'
  const billLabel = result.finalBill < 0       ? '✓ Carry Forward' : '✗ Amount Payable'
  return [
    `📊 Net Metering Bill — ${month}`,
    '',
    `Net Electricity Charges : ${result.netElectricity.toFixed(2)} Rs  (${netLabel})`,
    `Final Bill               : ${result.finalBill.toFixed(2)} Rs  (${billLabel})`,
    '',
    `📋 Unit Details:`,
    `IMP-OP: ${result.impop}  |  IMP-PK: ${result.imppk}`,
    `EXP-OP: ${result.expop}  |  EXP-PK: ${result.exppk}`,
    `NET-OP: ${result.netop}  |  NET-PK: ${result.netpk}`,
    `Total OP (with carry): ${result.totalOP}`,
    `Total PK (with carry): ${result.totalPK}`,
    '',
    '— Net Metering Calculator Pro',
  ].join('\n')
}

function Tip({ text }: { text: string }) {
  return (
    <span className="tip" tabIndex={0} aria-label={text}>
      <i className="tip-icon" aria-hidden="true">i</i>
      <span className="tip-content" role="tooltip">{text}</span>
    </span>
  )
}

export default function Home() {
  const [billMonth, setBillMonth]           = useState('')
  const [history, setHistory]               = useState<BillRecord[]>([])
  const [result, setResult]                 = useState<CalcResult | null>(null)
  const [prevOPPositive, setPrevOPPositive] = useState(false)
  const [loading, setLoading]               = useState(true)
  const [fadeOut, setFadeOut]               = useState(false)

  useEffect(() => {
    const today = new Date()
    setBillMonth(`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`)
    const t1 = setTimeout(() => setFadeOut(true), 1600)
    const t2 = setTimeout(() => setLoading(false), 2100)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  const prevOP       = useRef<HTMLInputElement>(null)
  const prevPK       = useRef<HTMLInputElement>(null)
  const importRate   = useRef<HTMLInputElement>(null)
  const impopPrev    = useRef<HTMLInputElement>(null)
  const impopPres    = useRef<HTMLInputElement>(null)
  const imppkPrev    = useRef<HTMLInputElement>(null)
  const imppkPres    = useRef<HTMLInputElement>(null)
  const expopPrev    = useRef<HTMLInputElement>(null)
  const expopPres    = useRef<HTMLInputElement>(null)
  const exppkPrev    = useRef<HTMLInputElement>(null)
  const exppkPres    = useRef<HTMLInputElement>(null)
  const peakRate     = useRef<HTMLInputElement>(null)
  const exportRate   = useRef<HTMLInputElement>(null)
  const fixedCharges = useRef<HTMLInputElement>(null)
  const arrears      = useRef<HTMLInputElement>(null)

  function v(ref: React.RefObject<HTMLInputElement | null>) {
    return parseFloat(ref.current?.value || '') || 0
  }

  function calc() {
    const impop = v(impopPres) - v(impopPrev)
    const imppk = v(imppkPres) - v(imppkPrev)
    const expop = v(expopPres) - v(expopPrev)
    const exppk = v(exppkPres) - v(exppkPrev)
    const netop = impop - expop
    const netpk = imppk - exppk
    const totalOP = v(prevOP) + netop
    const totalPK = v(prevPK) + netpk
    const opCredit  = Math.abs(totalOP) * v(exportRate)
    const pkCharges = totalPK * v(peakRate)
    const netElectricity = -(opCredit - pkCharges - v(fixedCharges))
    const finalBill      = netElectricity + v(arrears)
    setResult({ impop, imppk, expop, exppk, netop, netpk, totalOP, totalPK, netElectricity, finalBill })
  }

  function resetCalc() {
    if (!window.confirm('Are you sure you want to reset all current calculations?')) return
    ;[impopPrev, impopPres, imppkPrev, imppkPres,
      expopPrev, expopPres, exppkPrev, exppkPres].forEach(r => {
      if (r.current) r.current.value = ''
    })
    if (prevOP.current)  prevOP.current.value  = ''
    if (prevPK.current)  prevPK.current.value  = ''
    if (arrears.current) arrears.current.value = '0'
    setResult(null)
    setPrevOPPositive(false)
  }

  function saveBill() {
    if (!result) return
    setHistory(prev => [...prev, {
      month: billMonth,
      netElectricity: result.netElectricity.toFixed(2),
      finalBill: result.finalBill.toFixed(2),
    }])
  }

  function deleteBill(index: number) {
    setHistory(prev => prev.filter((_, i) => i !== index))
  }

  const isCredit = (n: number) => n < 0

  return (
    <>
      {loading && (
        <div className={`loadingScreen${fadeOut ? ' loadingFadeOut' : ''}`} aria-label="Loading application" role="status">
          <div className="loadingContent">
            <div className="loadingLogo">
              <span className="loadingLogoIcon">☀️</span>
              <div className="loadingRing" />
            </div>
            <h1 className="loadingTitle">Net Metering Calculator Pro</h1>
            <p className="loadingSubtext">Loading Net Metering Calculator Pro...</p>
            <div className="loadingBar"><div className="loadingBarFill" /></div>
          </div>
        </div>
      )}

      <main id="main-content" className="container">

        <header className="header">
          <h1>Net Metering Calculator Pro</h1>
          <p>Track your solar export &amp; import units · Calculate net bill · Save monthly records</p>
        </header>

        {/* Step 1 & 2 */}
        <div className="grid no-print">
          <section className="card" aria-labelledby="balances-heading">
            <h2 id="balances-heading">
              <span className="step" aria-hidden="true">1</span>
              Previous Balances
            </h2>
            <table role="presentation"><tbody>
              <tr>
                <td><label htmlFor="prevOP" className="field-label">Previous OP<Tip text="Carry-over Off-Peak balance from last month's bill. A negative value means you have a credit in your favour." /></label></td>
                <td><input ref={prevOP} id="prevOP" type="number" defaultValue="-1767" onChange={e => setPrevOPPositive(parseFloat(e.target.value) > 0)} /></td>
              </tr>
              <tr>
                <td><label htmlFor="prevPK" className="field-label">Previous PK<Tip text="Carry-over Peak balance from last month's bill. Positive means you owe peak units; negative means a credit." /></label></td>
                <td><input ref={prevPK} id="prevPK" type="number" defaultValue="60" /></td>
              </tr>
            </tbody></table>
          </section>

          <section className="card" aria-labelledby="rates-heading">
            <h2 id="rates-heading">
              <span className="step" aria-hidden="true">2</span>
              Rates &amp; Charges
            </h2>
            <table role="presentation"><tbody>
              <tr>
                <td><label htmlFor="peakRate" className="field-label">Peak Rate<Tip text="Per-unit cost for Peak-hour electricity consumed from the grid (Rs/kWh)." /></label></td>
                <td><input ref={peakRate} id="peakRate" type="number" step="0.001" defaultValue="46.85" /></td>
              </tr>
              <tr>
                <td><label htmlFor="exportRate" className="field-label">Export Rate<Tip text="Per-unit rate at which DISCO buys your solar electricity (Rs/kWh)." /></label></td>
                <td><input ref={exportRate} id="exportRate" type="number" step="0.001" defaultValue="25.32" /></td>
              </tr>
              <tr>
                <td><label htmlFor="fixedCharges" className="field-label">Fixed Charges<Tip text="Monthly fixed/service charges levied by the DISCO regardless of units consumed." /></label></td>
                <td><input ref={fixedCharges} id="fixedCharges" type="number" defaultValue="2549" /></td>
              </tr>
              {prevOPPositive && (
                <tr>
                  <td><label htmlFor="importRate" className="field-label">Import Rate<Tip text="Per-unit rate for the positive OP balance being imported from the grid (Rs/kWh)." /></label></td>
                  <td><input ref={importRate} id="importRate" type="number" step="0.001" placeholder="Rs/kWh" /></td>
                </tr>
              )}
              <tr>
                <td><label htmlFor="arrears" className="field-label">Arrears (+/−)<Tip text="Any outstanding dues (+) or advance payments (−) carried from a previous bill." /></label></td>
                <td><input ref={arrears} id="arrears" type="number" defaultValue="0" /></td>
              </tr>
            </tbody></table>
          </section>
        </div>

        {/* Step 3 — Readings */}
        <section className="card no-print" aria-labelledby="readings-heading">
          <h2 id="readings-heading">
            <span className="step" aria-hidden="true">3</span>
            Meter Readings
          </h2>
          <div className="readingsLegend" role="note" aria-label="Reading types legend">
            <span style={{ color: '#1d4ed8', fontWeight: 600, fontSize: 13 }}>
              <span className="legend-dot" style={{ background: '#bfdbfe' }} />IMP — Grid import (energy consumed)
            </span>
            <span style={{ color: '#15803d', fontWeight: 600, fontSize: 13 }}>
              <span className="legend-dot" style={{ background: '#bbf7d0' }} />EXP — Solar export (energy generated)
            </span>
            <span style={{ color: '#6b7280', fontSize: 13 }}>OP = Off-Peak &nbsp;|&nbsp; PK = Peak</span>
          </div>
          <table className="readingsTable">
            <thead>
              <tr>
                <th scope="col">Type</th>
                <th scope="col">Previous Reading<Tip text="The reading on your meter at the start (end of last month)." /></th>
                <th scope="col">Present Reading<Tip text="The reading on your meter right now (end of this month)." /></th>
                <th scope="col">Units<Tip text="Units consumed or generated this month (Present − Previous)." /></th>
              </tr>
            </thead>
            <tbody>
              <tr className="imp-row">
                <td><span className="field-label">IMP-OP<Tip text="Off-Peak imported units — grid energy consumed outside peak hours." /></span></td>
                <td><input ref={impopPrev} type="number" aria-label="IMP-OP previous reading" /></td>
                <td><input ref={impopPres} type="number" aria-label="IMP-OP present reading" /></td>
                <td className={`unitCell ${result ? 'imp' : 'dash'}`} aria-live="polite">{result ? result.impop : '—'}</td>
              </tr>
              <tr className="imp-row">
                <td><span className="field-label">IMP-PK<Tip text="Peak imported units — grid energy consumed during peak hours (usually 6 pm – 10 pm)." /></span></td>
                <td><input ref={imppkPrev} type="number" aria-label="IMP-PK previous reading" /></td>
                <td><input ref={imppkPres} type="number" aria-label="IMP-PK present reading" /></td>
                <td className={`unitCell ${result ? 'imp' : 'dash'}`} aria-live="polite">{result ? result.imppk : '—'}</td>
              </tr>
              <tr aria-hidden="true">
                <td colSpan={4} style={{ padding: '2px 0' }}><hr className="divider" style={{ margin: '4px 0' }} /></td>
              </tr>
              <tr className="exp-row">
                <td><span className="field-label">EXP-OP<Tip text="Off-Peak exported units — solar energy fed back to the grid outside peak hours." /></span></td>
                <td><input ref={expopPrev} type="number" aria-label="EXP-OP previous reading" /></td>
                <td><input ref={expopPres} type="number" aria-label="EXP-OP present reading" /></td>
                <td className={`unitCell ${result ? 'exp' : 'dash'}`} aria-live="polite">{result ? result.expop : '—'}</td>
              </tr>
              <tr className="exp-row">
                <td><span className="field-label">EXP-PK<Tip text="Peak exported units — solar energy fed back to the grid during peak hours." /></span></td>
                <td><input ref={exppkPrev} type="number" aria-label="EXP-PK previous reading" /></td>
                <td><input ref={exppkPres} type="number" aria-label="EXP-PK present reading" /></td>
                <td className={`unitCell ${result ? 'exp' : 'dash'}`} aria-live="polite">{result ? result.exppk : '—'}</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Step 4 — Calculate */}
        <div className="actionBar no-print" role="region" aria-label="Calculate your bill">
          <div className="actionBtns">
            <button className="btn calcBtn" onClick={calc} aria-label="Calculate net metering bill">⚡ Calculate Bill</button>
            <button className="btn resetBtn" onClick={resetCalc} aria-label="Reset calculator">🔄 Reset Calculator</button>
          </div>
          <p>Fill in all readings above, then click to compute your net bill.</p>
        </div>

        {/* Results */}
        <div aria-live="polite" aria-atomic="true">
          {result && (
            <>
              <div className="resultBox" role="region" aria-label="Bill summary">
                <div className="resultCard">
                  <div className="resultTitle">Net Electricity Charges</div>
                  <div className={`resultValue ${isCredit(result.netElectricity) ? 'green' : 'red'}`}>
                    {result.netElectricity.toFixed(2)} Rs
                  </div>
                  <span className={`resultBadge ${isCredit(result.netElectricity) ? 'credit' : 'debit'}`}>
                    {isCredit(result.netElectricity) ? '✓ Credit' : '✗ Debit'}
                  </span>
                </div>
                <div className="resultCard">
                  <div className="resultTitle">Final Bill</div>
                  <div className={`resultValue ${isCredit(result.finalBill) ? 'green' : 'red'}`}>
                    {result.finalBill.toFixed(2)} Rs
                  </div>
                  <span className={`resultBadge ${isCredit(result.finalBill) ? 'credit' : 'debit'}`}>
                    {isCredit(result.finalBill) ? '✓ Credit — carry forward' : '✗ Amount payable'}
                  </span>
                </div>
              </div>

              <section className="card print-break" aria-labelledby="detail-heading">
                <h2 id="detail-heading">📋 Calculation Breakdown</h2>
                <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>Units consumed or generated this month</p>
                <table className="detailTable" aria-label="Unit details"><tbody>
                  <tr><td>IMP-OP Units</td><td style={{ color: '#1d4ed8' }}>{result.impop}</td></tr>
                  <tr><td>IMP-PK Units</td><td style={{ color: '#1d4ed8' }}>{result.imppk}</td></tr>
                  <tr><td>EXP-OP Units</td><td style={{ color: '#15803d' }}>{result.expop}</td></tr>
                  <tr><td>EXP-PK Units</td><td style={{ color: '#15803d' }}>{result.exppk}</td></tr>
                </tbody></table>
                <hr className="divider" />
                <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>Net position after offsetting import vs export</p>
                <table className="detailTable" aria-label="Net position"><tbody>
                  <tr><td>NET-OP</td><td>{result.netop}</td></tr>
                  <tr><td>NET-PK</td><td>{result.netpk}</td></tr>
                  <tr><td>Total OP (with carry-over)</td><td>{result.totalOP}</td></tr>
                  <tr><td>Total PK (with carry-over)</td><td>{result.totalPK}</td></tr>
                </tbody></table>
                <hr className="divider" />
                <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>Final financial summary</p>
                <table className="detailTable" aria-label="Financial summary"><tbody>
                  <tr className="totalRow">
                    <td>Net Electricity Charges</td>
                    <td className={isCredit(result.netElectricity) ? 'green' : 'red'}>{result.netElectricity.toFixed(2)} Rs</td>
                  </tr>
                  <tr className="totalRow">
                    <td>Final Bill</td>
                    <td className={isCredit(result.finalBill) ? 'green' : 'red'}>{result.finalBill.toFixed(2)} Rs</td>
                  </tr>
                </tbody></table>
              </section>

              <div className="no-print printActions">
                <button className="btn printBtn" onClick={() => window.print()}>🖨️ Print / Save PDF</button>
                <button className="btn whatsappBtn" onClick={() => window.open('https://wa.me/?text=' + encodeURIComponent(buildShareText(result, billMonth)), '_blank')}>
                  💬 WhatsApp
                </button>
                <button className="btn smsBtn" onClick={() => { window.location.href = 'sms:?body=' + encodeURIComponent(buildShareText(result, billMonth)) }}>
                  📱 SMS
                </button>
              </div>
            </>
          )}
        </div>

        {/* Step 5 — Save */}
        <section className="card no-print" aria-labelledby="save-heading">
          <h2 id="save-heading"><span className="step" aria-hidden="true">5</span>Save Bill Record</h2>
          <div className="billRecordRow">
            <label htmlFor="billMonth" style={{ fontSize: 14, fontWeight: 500 }}>Month / Year</label>
            <input id="billMonth" type="month" value={billMonth} onChange={e => setBillMonth(e.target.value)} aria-label="Select month and year for this bill" />
            <button className="btn saveBtn" onClick={saveBill} disabled={!result} aria-disabled={!result} title={result ? 'Save this bill to history' : 'Calculate the bill first before saving'}>
              💾 Save Bill
            </button>
          </div>
          {!result && <p style={{ fontSize: 12, color: '#9ca3af', marginTop: 10 }}>Calculate the bill first, then save it here.</p>}
        </section>

        {/* Bill History */}
        <section className="card no-print" aria-labelledby="history-heading">
          <h2 id="history-heading">📚 Bill History</h2>
          <table className="historyTable" aria-label="Saved bill records">
            <thead>
              <tr>
                <th scope="col">Month</th>
                <th scope="col">Net Charges (Rs)</th>
                <th scope="col">Final Bill (Rs)</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr><td colSpan={4}>
                  <div className="emptyState">
                    No records saved yet.<br />
                    <span style={{ fontSize: 12 }}>Calculate a bill and press "Save Bill" to add an entry.</span>
                  </div>
                </td></tr>
              ) : (
                history.map((bill, i) => (
                  <tr key={i}>
                    <td>{bill.month}</td>
                    <td className={parseFloat(bill.netElectricity) < 0 ? 'green' : 'red'} style={{ fontWeight: 600 }}>{bill.netElectricity}</td>
                    <td className={parseFloat(bill.finalBill) < 0 ? 'green' : 'red'} style={{ fontWeight: 600 }}>{bill.finalBill}</td>
                    <td>
                      <button className="btn" style={{ background: '#fee2e2', color: '#dc2626', padding: '6px 12px', fontSize: 13 }} onClick={() => deleteBill(i)} aria-label={`Delete bill record for ${bill.month}`}>
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>

      </main>
    </>
  )
}
