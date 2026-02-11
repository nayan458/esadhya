import React, { useState } from "react";
import {
    Box,
    Typography,
    Avatar,
    Divider,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    ListItemSecondaryAction,
    IconButton,
    Tooltip,
} from "@mui/material";
import { CheckCircle, Cake, Chat, Person, CalendarToday } from "@mui/icons-material";

const initialNotifications = [
    {
        icon: <Cake sx={{ color: "#4CAF50" }} />,
        title: "It's Cristina danny's birthday today.",
        time: "3:00 AM",
        subtext: "2 min ago",
        unread: true,
    },
    {
        icon: <Chat sx={{ color: "#03A9F4" }} />,
        title: "Aida Burg commented your post.",
        time: "6:00 AM",
        subtext: "5 August",
        unread: true,
    },
    {
        icon: <Person sx={{ color: "#FF5722" }} />,
        title: "Your Profile is Complete 60%",
        time: "2:45 PM",
        subtext: "7 hours ago",
        unread: false,
    },
    {
        icon: <CalendarToday sx={{ color: "#3F51B5" }} />,
        title: "Cristina Danny invited to join Meeting.",
        time: "9:10 PM",
        subtext: "Daily scrum meeting time",
        unread: false,
    },
];

const NotificationDropdown = ({ initialNotifications, selectedColor, setSelectedColor }) => {

    const [notifications, setNotifications] = useState(initialNotifications);

    const handleMarkAllRead = () => {
        const updated = notifications.map((n) => ({ ...n, unread: false }));
        setNotifications(updated);
    };

    return (
        <Box
            sx={{
                width: 450,
                borderRadius: "12px",
                bgcolor: "#fff",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                p: 2,
                position: "absolute",
                top: 0,
                right: 20,
                zIndex: 1300,
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 1,
                }}
            >
                <Typography variant="subtitle1" fontWeight={600}>
                    Notification
                </Typography>
                <Tooltip title="Mark all as read">
                    <IconButton onClick={handleMarkAllRead}>
                        <CheckCircle sx={{ color: "#4CAF50" }} />
                    </IconButton>
                </Tooltip>
            </Box>

            <Divider sx={{ mb: 1 }} />

            {/* List of notifications */}
            <List dense>
                {notifications.map((item, index) => (
                    // <ListItem
                    //     key={index}
                    //     alignItems="flex-start"
                    //     sx={{
                    //         px: 0,
                    //         bgcolor: item.unread ? "#f9f9f9" : "transparent",
                    //         borderLeft: item.unread ? "3px solid #1A73E8" : "3px solid transparent",
                    //         borderRadius: "4px",
                    //         mb: 0.5
                    //     }}
                    // >
                    <ListItem
                        key={index}
                        alignItems="flex-start"
                        sx={{
                            px: 0,
                            bgcolor: item.unread ? `${selectedColor}10` : "transparent", // 10% opacity
                            borderLeft: item.unread ? `3px solid ${selectedColor}` : "3px solid transparent",
                            borderRadius: "4px",
                            mb: 0.5,
                            transition: "all 0.3s ease",
                            "&:hover": {
                                backgroundColor: item.unread ? `${selectedColor}20` : "#fafafa", // slightly deeper tint on hover
                            },
                        }}
                    >
                        <ListItemAvatar>
                            <Avatar
                                sx={{
                                    bgcolor: "transparent",
                                    color: "inherit",
                                    width: 36,
                                    height: 36,
                                }}
                            >
                                {item.icon}
                            </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                            primary={
                                <Typography
                                    variant="body2"
                                    fontWeight={item.unread ? 600 : 500}
                                >
                                    {item.title}
                                </Typography>
                            }
                            secondary={
                                <Typography variant="caption" color="text.secondary">
                                    {item.subtext}
                                </Typography>
                            }
                        />
                        <ListItemSecondaryAction>
                            <Typography variant="caption" color="text.secondary">
                                {item.time}
                            </Typography>
                        </ListItemSecondaryAction>
                    </ListItem>
                ))}
            </List>

            {/* Footer */}
            <Box textAlign="center" mt={1}>
                <Typography
                    variant="body2"
                    sx={{
                        color: "#3f51b5",
                        fontWeight: 500,
                        cursor: "pointer",
                        "&:hover": { textDecoration: "underline" },
                    }}
                >
                    View All
                </Typography>
            </Box>
        </Box>
    );
};

export default NotificationDropdown;
