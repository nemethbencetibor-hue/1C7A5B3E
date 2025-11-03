export default function RootLayout({ children }: { children: React.ReactNode }) {
return (
<html lang="hu">
<body style={{ margin: 0, backgroundColor: "#f4f4f4" }}>
{children}
</body>
</html>
);
}