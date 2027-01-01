export interface DemoMetrics {
  mrrCents: number
  arrCents: number
  churnRate: number
  ltvCents: number
  activeCustomers: number
  runwayMonths: number
}

export interface DemoMetricsHistory {
  date: string
  mrrCents: number
  arrCents: number
  churnRate: number
  ltvCents: number
}

export interface DemoInvoice {
  id: string
  customerName: string
  customerEmail: string
  amountCents: number
  dueDate: string
  status: "draft" | "sent" | "paid" | "overdue"
}

export interface DemoForecast {
  forecastDate: string
  amountCents: number
  type: "revenue" | "expense"
  p50Cents: number | null
  p80Cents: number | null
  p95Cents: number | null
}

export function getDemoMetrics(): DemoMetrics {
  return {
    mrrCents: 2450000,
    arrCents: 29400000,
    churnRate: 2.1,
    ltvCents: 1780000,
    activeCustomers: 142,
    runwayMonths: 18,
  }
}

export function getDemoMetricsHistory(days = 30): DemoMetricsHistory[] {
  const data: DemoMetricsHistory[] = []
  const metrics = getDemoMetrics()

  // The series always ends at the exact MRR/ARR shown on the KPI card, so the
  // demo dashboard cannot show two different numbers for the same metric.
  const endGrowth = 1.3
  const startMrr = metrics.mrrCents / endGrowth
  const startArr = metrics.arrCents / endGrowth
  const startLtv = metrics.ltvCents / endGrowth

  for (let i = days; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const progress = i / days // 1 = oldest day, 0 = today
    const growthFactor = 1 + (1 - progress) * (endGrowth - 1)
    // Deterministic gentle variation that fades to zero on the latest day.
    const noise = 1 + Math.sin(i * 0.7) * 0.02 * progress

    data.push({
      date: date.toISOString().split("T")[0],
      mrrCents: Math.round(startMrr * growthFactor * noise),
      arrCents: Math.round(startArr * growthFactor * noise),
      churnRate: Math.round((metrics.churnRate + progress * 1.2) * 10) / 10,
      ltvCents: Math.round(startLtv * growthFactor * noise),
    })
  }
  return data
}

export function getDemoInvoices(): DemoInvoice[] {
  const now = new Date()
  return [
    { id: 'demo_inv_1', customerName: 'Acme Corp', customerEmail: 'billing@acmecorp.com', amountCents: 420000, dueDate: new Date(now.getTime() - 5 * 86400000).toISOString().split('T')[0], status: 'paid' },
    { id: 'demo_inv_2', customerName: 'Globex Inc', customerEmail: 'ap@globex.io', amountCents: 150000, dueDate: new Date(now.getTime() + 10 * 86400000).toISOString().split('T')[0], status: 'sent' },
    { id: 'demo_inv_3', customerName: 'Initech', customerEmail: 'finance@initech.com', amountCents: 780000, dueDate: new Date(now.getTime() - 12 * 86400000).toISOString().split('T')[0], status: 'overdue' },
    { id: 'demo_inv_4', customerName: 'Umbrella Co', customerEmail: 'treasury@umbrella.co', amountCents: 250000, dueDate: new Date(now.getTime() - 2 * 86400000).toISOString().split('T')[0], status: 'paid' },
    { id: 'demo_inv_5', customerName: 'Stark Industries', customerEmail: 'invoices@stark.com', amountCents: 995000, dueDate: new Date(now.getTime() + 14 * 86400000).toISOString().split('T')[0], status: 'draft' },
  ]
}

export function getDemoInvoiceStats() {
  const invoices = getDemoInvoices()
  // Outstanding = issued but unpaid (sent + overdue). Drafts are not yet
  // receivable and paid invoices are settled, so neither counts.
  const outstanding = invoices.filter(
    (i) => i.status === "sent" || i.status === "overdue"
  )
  return {
    total: invoices.length,
    paid: invoices.filter((i) => i.status === "paid").length,
    totalAmountCents: invoices.reduce((sum, i) => sum + i.amountCents, 0),
    outstandingCents: outstanding.reduce((sum, i) => sum + i.amountCents, 0),
    outstandingCount: outstanding.length,
  }
}

export function getDemoForecasts(days = 90): DemoForecast[] {
  const data: DemoForecast[] = []
  // Anchor the forecast to the same demo MRR as the overview KPI card:
  // daily revenue starts at MRR/30 and grows gently; expenses run at 70%.
  // Deterministic variation (no Math.random) so server/client renders match
  // and the chart does not reshuffle on every render.
  const baseRevenue = Math.round(getDemoMetrics().mrrCents / 30)
  const baseExpense = Math.round(baseRevenue * 0.7)
  const growthRate = 0.002

  for (let i = 0; i < days; i++) {
    const date = new Date()
    date.setDate(date.getDate() + i)
    const dateStr = date.toISOString().split("T")[0]
    const growth = 1 + growthRate * i
    const noise = 1 + Math.sin(i * 0.9) * 0.04

    const revenueAmount = Math.round(baseRevenue * growth * noise)
    const expenseAmount = Math.round(baseExpense * growth * (1 + Math.cos(i * 0.7) * 0.02))
    const stdDev = revenueAmount * 0.1 * Math.sqrt(1 + i / 30)

    data.push({
      forecastDate: dateStr,
      amountCents: revenueAmount,
      type: "revenue",
      p50Cents: revenueAmount,
      p80Cents: revenueAmount - Math.round(stdDev * 0.84),
      p95Cents: revenueAmount - Math.round(stdDev * 1.65),
    })
    data.push({
      forecastDate: dateStr,
      amountCents: expenseAmount,
      type: "expense",
      p50Cents: expenseAmount,
      p80Cents: expenseAmount + Math.round(stdDev * 0.84),
      p95Cents: expenseAmount + Math.round(stdDev * 1.65),
    })
  }
  return data
}
