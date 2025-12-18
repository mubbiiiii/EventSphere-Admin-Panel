import React, { useState, useEffect } from "react";
import axios from "axios";
import {
    Box,
    Card,
    CardContent,
    Typography,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    IconButton,
    Tooltip,
} from "@mui/material";

import Navbar from "../components/Navbar";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function ApproveBoothRequest() {
    const [venues, setVenues] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadVenues = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/venues");
            setVenues(res.data.venues);
        } catch (err) {
            console.error(err);
        }
        setLoading(false);
    };

    useEffect(() => {
        loadVenues();
    }, []);

    const approveBooth = async (venueId, hallIdx, boothIdx, userId, eventId) => {
        try {
            await axios.post("http://localhost:5000/api/venues/approve-booth", {
                venueId,
                hallIdx,
                boothIdx,
                userId,
                eventId
            });
            alert("Booth Approved Successfully!");
            loadVenues();
        } catch (err) {
            console.error(err);
            alert("Error approving booth");
        }
    };

    return (
        <>
            <Navbar />
            <Box className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
                <Card className="border border-slate-200 hover:shadow-xl transition-all duration-300">
                    <CardContent className="p-8">
                        <Typography variant="h4" className="font-bold text-slate-800 mb-6">
                            📦 Booth Approval Requests
                        </Typography>

                        {loading ? (
                            <Typography className="text-slate-600 text-center py-8">
                                Loading...
                            </Typography>
                        ) : venues.length === 0 ? (
                            <Typography className="text-slate-600 text-center py-8">
                                No venues available.
                            </Typography>
                        ) : (
                            venues.map((venue) => (
                                <Box key={venue._id} className="mb-12">
                                    <Typography variant="h5" className="font-bold mb-3 text-slate-700">
                                        {venue.name}
                                    </Typography>

                                    {venue.halls.map((hall, hallIdx) => (
                                        <Box
                                            key={hall._id}
                                            className="border border-slate-200 rounded-xl shadow-sm mb-8 bg-white"
                                        >
                                            <Typography
                                                variant="h6"
                                                className="p-4 font-semibold bg-slate-100 rounded-t-xl"
                                            >
                                                🏛 Hall: {hall.name} — Capacity: {hall.capacity}
                                            </Typography>

                                            <Table>
                                                <TableHead className="bg-gradient-to-r from-blue-500 to-purple-500">
                                                    <TableRow>
                                                        <TableCell className="text-white font-semibold">
                                                            Booth Name
                                                        </TableCell>
                                                        <TableCell className="text-white font-semibold">
                                                            Status
                                                        </TableCell>
                                                        <TableCell className="text-white font-semibold">
                                                            Requested Users
                                                        </TableCell>
                                                        <TableCell
                                                            className="text-white font-semibold text-center"
                                                        >
                                                            Actions
                                                        </TableCell>
                                                    </TableRow>
                                                </TableHead>

                                                <TableBody>
                                                    {hall.booths.map((booth, boothIdx) => (
                                                        <TableRow
                                                            key={booth._id}
                                                            className="hover:bg-slate-100 transition cursor-pointer"
                                                        >
                                                            <TableCell>{booth.name}</TableCell>
                                                            <TableCell className="font-semibold">
                                                                {booth.status}
                                                            </TableCell>

                                                            <TableCell>
                                                                {booth.status === "requested" &&
                                                                    booth.requestedUsers.length > 0 ? (
                                                                    booth.requestedUsers.map((u) => (
                                                                        <div key={u}>User ID: {u}</div>
                                                                    ))
                                                                ) : (
                                                                    <span className="text-slate-500">
                                                                        No requests
                                                                    </span>
                                                                )}
                                                            </TableCell>

                                                            <TableCell align="center">
                                                                {booth.status === "requested" &&
                                                                    booth.requestedUsers.length > 0 ? (
                                                                    booth.requestedUsers.map((u) => (
                                                                        <Tooltip title="Approve" key={u}>
                                                                            <IconButton
                                                                                onClick={() =>
                                                                                    approveBooth(venue._id, hallIdx, boothIdx, u, null)
                                                                                }
                                                                            >
                                                                                <CheckCircleIcon className="text-green-600" />
                                                                            </IconButton>
                                                                        </Tooltip>
                                                                    ))
                                                                ) : (
                                                                    <span className="text-slate-400">—</span>
                                                                )}
                                                            </TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </Box>
                                    ))}
                                </Box>
                            ))
                        )}
                    </CardContent>
                </Card>
            </Box>
        </>
    );
}
