import React from "react";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

type Props = {};

const NotesPage = (props: Props) => {
	return (
		<Box>
			<Typography variant="h4">Notes</Typography>
			<Box>
				<hr />
				<p>date: 19-Dec-2026</p>
				<ul>
					<li>REMOTE / HYBRID = Python most of the time</li>
					<li>On site = Java / Spring stuff</li>
				</ul>
			</Box>
		</Box>
	);
};

export default NotesPage;
