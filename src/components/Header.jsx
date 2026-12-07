import React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { Link } from 'react-router-dom';
import { Tooltip } from '@mui/material';

function Header() {
  const aboutMessage =
    "An AI Resume Builder suggests job-specific keywords, professional summaries, and skill recommendations to make the resume more effective and ATS friendly. The main goal is to simplify resume creation and help job seekers build professional resumes in a few minutes.";

  return (
    <>
      <AppBar
        position="fixed"
        className="bg-dark"
        sx={{
          top: 0,
          left: 0,
          right: 0,
          width: '100%',
          zIndex: 1200
        }}
      >
        <Toolbar
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            minHeight: '64px !important',
            py: 1,
            gap: 2
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <IconButton
              size="large"
              edge="start"
              color="inherit"
              sx={{ mr: 1 }}
            >
              <img
                src="https://tse1.mm.bing.net/th/id/OIP.FKgQ9vib4RS0aTlupIklIgAAAA?r=0&w=366&h=362&rs=1&pid=ImgDetMain&o=7&rm=3"
                alt="icon"
                width="40px"
              />
            </IconButton>

            <Typography variant="h6" component="div">
              <Link
                to="/"
                className="text-light text-decoration-none fw-bolder"
              >
                AI-Resume Builder
              </Link>
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: { xs: 1, sm: 3 }
            }}
          >
            <Link
              to="/all-resumes"
              className="text-light text-decoration-none"
            >
              ALL RESUMES
            </Link>

            <Link
              to="/download"
              className="text-light text-decoration-none"
            >
              ALL DOWNLOADS
            </Link>

            <Tooltip title={aboutMessage}>
              <Button color="inherit" className="fs-6">
                ABOUT US
              </Button>
            </Tooltip>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Space below fixed navbar */}
      <Toolbar
        sx={{
          minHeight: '64px !important',
          height: { xs: 'auto', sm: '64px' }
        }}
      />
    </>
  );
}

export default Header;