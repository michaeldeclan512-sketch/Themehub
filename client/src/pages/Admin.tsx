import { useQuery } from "@tanstack/react-query";
import { WhitelistEntry } from "@shared/schema";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Wallet, Users, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Admin() {
  const { data, isLoading } = useQuery<{ entries: WhitelistEntry[] }>({
    queryKey: ["/api/whitelist"],
  });

  const entries = data?.entries || [];

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#6C63FF] to-[#8E44AD] p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold text-white" data-testid="text-admin-title">
            Admin Panel
          </h1>
          <p className="text-white/80" data-testid="text-admin-subtitle">
            Manage your NFT whitelist entries
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-entries">
                {entries.length}
              </div>
              <p className="text-xs text-muted-foreground">Wallet addresses submitted</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Latest Entry</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-latest-entry">
                {entries.length > 0 ? formatDate(entries[entries.length - 1].createdAt).split(",")[0] : "N/A"}
              </div>
              <p className="text-xs text-muted-foreground">Most recent submission</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Status</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                <Badge variant="default" className="text-base">Active</Badge>
              </div>
              <p className="text-xs text-muted-foreground">Whitelist is open</p>
            </CardContent>
          </Card>
        </div>

        {/* Wallet Entries Table */}
        <Card>
          <CardHeader>
            <CardTitle>Wallet Addresses</CardTitle>
            <CardDescription>
              All submitted wallet addresses for the NFT whitelist
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8 text-muted-foreground" data-testid="text-loading">
                Loading entries...
              </div>
            ) : entries.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground" data-testid="text-no-entries">
                No wallet addresses submitted yet
              </div>
            ) : (
              <div className="rounded-md border overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">#</TableHead>
                      <TableHead>Wallet Address</TableHead>
                      <TableHead>Submitted At</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {entries.map((entry, index) => (
                      <TableRow key={entry.id} data-testid={`row-wallet-${index}`}>
                        <TableCell className="font-medium">{index + 1}</TableCell>
                        <TableCell className="font-mono text-sm" data-testid={`text-wallet-${index}`}>
                          {entry.wallet}
                        </TableCell>
                        <TableCell data-testid={`text-date-${index}`}>
                          {formatDate(entry.createdAt)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Back to Landing Page */}
        <div className="text-center">
          <a
            href="/"
            className="text-white/80 hover:text-white underline text-sm"
            data-testid="link-home"
          >
            ← Back to Landing Page
          </a>
        </div>
      </div>
    </div>
  );
}
