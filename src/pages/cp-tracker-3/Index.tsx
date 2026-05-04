import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertTriangle, CheckCircle2, Clock, XCircle, Search, Eye, Building2, FileText, Landmark } from "lucide-react";

type Status = "On Track" | "At Risk" | "Blocked" | "Complete";

interface CPItem {
  id: string;
  cp: string;
  contractor: string;
  milestone: string;
  dueDate: string;
  status: Status;
  missingDoc: string | null;
  drawdownDate: string;
  owner: string;
  belfiusCondition: string;
  notes: string;
}

const SAMPLE_DATA: CPItem[] = [
  { id: "1", cp: "CP-01", contractor: "Demathieu & Bard", milestone: "Foundation Completion", dueDate: "2024-02-15", status: "Complete", missingDoc: null, drawdownDate: "2024-02-28", owner: "Lena Martens", belfiusCondition: "BC-04", notes: "All docs submitted and validated." },
  { id: "2", cp: "CP-02", contractor: "BESIX Group", milestone: "Structural Frame Sign-Off", dueDate: "2024-03-20", status: "At Risk", missingDoc: "Engineer Certification", drawdownDate: "2024-04-05", owner: "Tom Willems", belfiusCondition: "BC-07", notes: "Cert delayed by 3rd party lab." },
  { id: "3", cp: "CP-03", contractor: "CFE Contractors", milestone: "MEP Rough-In Inspection", dueDate: "2024-04-10", status: "Blocked", missingDoc: "Insurance Endorsement", drawdownDate: "2024-04-25", owner: "Sara Dubois", belfiusCondition: "BC-09", notes: "Broker unresponsive for 2 weeks." },
  { id: "4", cp: "CP-04", contractor: "Denys NV", milestone: "Facade Works Approval", dueDate: "2024-05-01", status: "On Track", missingDoc: null, drawdownDate: "2024-05-15", owner: "Pieter Van Dam", belfiusCondition: "BC-11", notes: "On schedule, docs in review." },
  { id: "5", cp: "CP-05", contractor: "BESIX Group", milestone: "Fit-Out Completion", dueDate: "2024-05-30", status: "On Track", missingDoc: null, drawdownDate: "2024-06-12", owner: "Lena Martens", belfiusCondition: "BC-14", notes: "Works progressing nominally." },
  { id: "6", cp: "CP-06", contractor: "Demathieu & Bard", milestone: "Final Handover Package", dueDate: "2024-06-20", status: "At Risk", missingDoc: "As-Built Drawings", drawdownDate: "2024-07-01", owner: "Tom Willems", belfiusCondition: "BC-17", notes: "Drawing revisions outstanding." },
  { id: "7", cp: "CP-07", contractor: "Strabag BE", milestone: "Environmental Clearance", dueDate: "2024-07-15", status: "Blocked", missingDoc: "Soil Survey Report", drawdownDate: "2024-07-30", owner: "Sara Dubois", belfiusCondition: "BC-19", notes: "Authority permit pending." },
  { id: "8", cp: "CP-08", contractor: "CFE Contractors", milestone: "Commissioning Tests", dueDate: "2024-08-05", status: "On Track", missingDoc: null, drawdownDate: "2024-08-20", owner: "Pieter Van Dam", belfiusCondition: "BC-21", notes: "Test schedule confirmed." }
];

const STATUS_CONFIG: Record<Status, { color: string; icon: React.ReactNode }> = {
  "Complete": { color: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30", icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  "On Track": { color: "bg-blue-500/15 text-blue-600 border-blue-500/30", icon: <Clock className="w-3.5 h-3.5" /> },
  "At Risk": { color: "bg-amber-500/15 text-amber-600 border-amber-500/30", icon: <AlertTriangle className="w-3.5 h-3.5" /> },
  "Blocked": { color: "bg-red-500/15 text-red-600 border-red-500/30", icon: <XCircle className="w-3.5 h-3.5" /> }
};

export default function CpTracker() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selected, setSelected] = useState<CPItem | null>(null);

  const filtered = useMemo(() => {
    return SAMPLE_DATA.filter(item => {
      const matchSearch =
        item.cp.toLowerCase().includes(search.toLowerCase()) ||
        item.contractor.toLowerCase().includes(search.toLowerCase()) ||
        item.milestone.toLowerCase().includes(search.toLowerCase()) ||
        item.owner.toLowerCase().includes(search.toLowerCase());
      const matchTab =
        activeTab === "all" ||
        (activeTab === "blocked" && item.status === "Blocked") ||
        (activeTab === "at-risk" && item.status === "At Risk") ||
        (activeTab === "on-track" && (item.status === "On Track" || item.status === "Complete"));
      return matchSearch && matchTab;
    });
  }, [search, activeTab]);

  const kpis = useMemo(() => ({
    total: SAMPLE_DATA.length,
    blocked: SAMPLE_DATA.filter(d => d.status === "Blocked").length,
    atRisk: SAMPLE_DATA.filter(d => d.status === "At Risk").length,
    complete: SAMPLE_DATA.filter(d => d.status === "Complete").length
  }), []);

  return (
    <div className="min-h-screen bg-background p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Construction Package Tracker</h1>
        <p className="text-muted-foreground mt-1">Unified view of CP milestones, Belfius conditions, and contractor deliverables.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1.5"><Building2 className="w-4 h-4" />Total CPs</CardTitle></CardHeader>
          <CardContent className="px-4 pb-4"><p className="text-3xl font-bold text-foreground">{kpis.total}</p></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1.5"><XCircle className="w-4 h-4 text-red-500" />Blocked</CardTitle></CardHeader>
          <CardContent className="px-4 pb-4"><p className="text-3xl font-bold text-red-500">{kpis.blocked}</p></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1.5"><AlertTriangle className="w-4 h-4 text-amber-500" />At Risk</CardTitle></CardHeader>
          <CardContent className="px-4 pb-4"><p className="text-3xl font-bold text-amber-500">{kpis.atRisk}</p></CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs font-medium text-muted-foreground flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-500" />Complete</CardTitle></CardHeader>
          <CardContent className="px-4 pb-4"><p className="text-3xl font-bold text-emerald-500">{kpis.complete}</p></CardContent>
        </Card>
      </div>

      <Card className="bg-card border-border">
        <CardHeader className="px-6 pt-5 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2"><Landmark className="w-4 h-4 text-primary" />Package Register</CardTitle>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search CP, contractor, owner…" className="pl-9 h-9 text-sm" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-3">
            <TabsList className="h-8">
              <TabsTrigger value="all" className="text-xs">All ({SAMPLE_DATA.length})</TabsTrigger>
              <TabsTrigger value="blocked" className="text-xs">Blocked ({kpis.blocked})</TabsTrigger>
              <TabsTrigger value="at-risk" className="text-xs">At Risk ({kpis.atRisk})</TabsTrigger>
              <TabsTrigger value="on-track" className="text-xs">On Track / Done</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border">
                  <TableHead className="pl-6 text-xs">CP</TableHead>
                  <TableHead className="text-xs">Contractor</TableHead>
                  <TableHead className="text-xs">Milestone</TableHead>
                  <TableHead className="text-xs">Due Date</TableHead>
                  <TableHead className="text-xs">Drawdown</TableHead>
                  <TableHead className="text-xs">Belfius Cond.</TableHead>
                  <TableHead className="text-xs">Missing Doc</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                  <TableHead className="text-xs">Owner</TableHead>
                  <TableHead className="pr-6 text-xs"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.length === 0 && (
                  <TableRow><TableCell colSpan={10} className="text-center text-muted-foreground py-10 text-sm">No packages match your filter.</TableCell></TableRow>
                )}
                {filtered.map(item => (
                  <TableRow key={item.id} className="border-border hover:bg-muted/40 transition-colors">
                    <TableCell className="pl-6 font-mono text-xs font-semibold text-primary">{item.cp}</TableCell>
                    <TableCell className="text-xs text-foreground">{item.contractor}</TableCell>
                    <TableCell className="text-xs text-foreground max-w-[160px] truncate">{item.milestone}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.dueDate}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.drawdownDate}</TableCell>
                    <TableCell className="text-xs font-mono text-muted-foreground">{item.belfiusCondition}</TableCell>
                    <TableCell className="text-xs">
                      {item.missingDoc
                        ? <span className="flex items-center gap-1 text-red-500"><FileText className="w-3 h-3" />{item.missingDoc}</span>
                        : <span className="text-emerald-500 text-xs">—</span>}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-xs flex items-center gap-1 w-fit ${STATUS_CONFIG[item.status].color}`}>
                        {STATUS_CONFIG[item.status].icon}{item.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{item.owner}</TableCell>
                    <TableCell className="pr-6">
                      <Button size="sm" variant="ghost" className="h-7 w-7 p-0" onClick={() => setSelected(item)}><Eye className="w-3.5 h-3.5" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selected} onOpenChange={open => { if (!open) setSelected(null); }}>
        <DialogContent className="max-w-md bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-foreground flex items-center gap-2">
              <span className="font-mono text-primary">{selected?.cp}</span> — {selected?.milestone}
            </DialogTitle>
          </DialogHeader>
          {selected && (
            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                <div><p className="text-xs text-muted-foreground">Contractor</p><p className="font-medium text-foreground">{selected.contractor}</p></div>
                <div><p className="text-xs text-muted-foreground">Owner</p><p className="font-medium text-foreground">{selected.owner}</p></div>
                <div><p className="text-xs text-muted-foreground">Due Date</p><p className="font-medium text-foreground">{selected.dueDate}</p></div>
                <div><p className="text-xs text-muted-foreground">Drawdown Date</p><p className="font-medium text-foreground">{selected.drawdownDate}</p></div>
                <div><p className="text-xs text-muted-foreground">Belfius Condition</p><p className="font-mono font-medium text-foreground">{selected.belfiusCondition}</p></div>
                <div><p className="text-xs text-muted-foreground">Status</p>
                  <Badge variant="outline" className={`text-xs flex items-center gap-1 w-fit mt-0.5 ${STATUS_CONFIG[selected.status].color}`}>
                    {STATUS_CONFIG[selected.status].icon}{selected.status}
                  </Badge>
                </div>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-1">Missing Document</p>
                {selected.missingDoc
                  ? <p className="text-red-500 font-medium flex items-center gap-1"><FileText className="w-3.5 h-3.5" />{selected.missingDoc}</p>
                  : <p className="text-emerald-500 font-medium">No missing documents</p>}
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-1">Notes</p>
                <p className="text-foreground">{selected.notes}</p>
              </div>
            </div>
          )}
          <DialogFooter><Button variant="outline" size="sm" onClick={() => setSelected(null)}>Close</Button></DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
