
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';

import jobRole from '../assets/jobRole.json';
import jobSkills from '../assets/jobSkills.json';
import summaries from '../assets/summaries.json';

import { saveResumeAPI } from '../../services/allAPI';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const steps = [
  'Basic Information',
  'Contact Details',
  'Education Details',
  'Review & Submit'
];

const myDetails = {
  fullName: ['Nikhitha Thomas'],
  phone: ['8848117819'],
  linkedin: ['https://www.linkedin.com/in/nikhitha-thomas/'],
  github: ['https://github.com/Nikhithathomas/Projects']
};

function Userinputs({ setResumeData, resumeData }) {

  const navigate = useNavigate();
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const renderStepContent = (stepCount) => {

    switch (stepCount) {

      case 0:
        return (
          <div>
            <h3>Person Details</h3>

            <div className="p-3 row">

              <Autocomplete
                freeSolo
                fullWidth
                options={myDetails.fullName}
                inputValue={resumeData.fullName || ''}
                onInputChange={(event, newValue) => {
                  setResumeData({
                    ...resumeData,
                    fullName: newValue
                  });
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="FullName"
                    variant="standard"
                  />
                )}
              />

              <TextField
                label="Location"
                variant="standard"
                value={resumeData.location || ''}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    location: e.target.value
                  })
                }
              />

              <FormControl variant="standard">
                <InputLabel>Choose Job Title</InputLabel>

                <Select
                  value={resumeData.job || ''}
                  onChange={(e) =>
                    setResumeData({
                      ...resumeData,
                      job: e.target.value
                    })
                  }
                >
                  {jobRole.jobRoles.map((job) => (
                    <MenuItem key={job} value={job}>
                      {job}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

            </div>
          </div>
        );

      case 1:
        return (
          <div>
            <h3>Contact Details</h3>

            <div className="p-3 row">

              <TextField
                label="Email"
                variant="standard"
                value={resumeData.email || ''}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    email: e.target.value
                  })
                }
              />

              <Autocomplete
                freeSolo
                fullWidth
                options={myDetails.phone}
                inputValue={resumeData.phone || ''}
                onInputChange={(event, newValue) => {
                  setResumeData({
                    ...resumeData,
                    phone: newValue
                  });
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Contact Number"
                    variant="standard"
                  />
                )}
              />

              <Autocomplete
                freeSolo
                fullWidth
                options={myDetails.linkedin}
                inputValue={resumeData.linkedin || ''}
                onInputChange={(event, newValue) => {
                  setResumeData({
                    ...resumeData,
                    linkedin: newValue
                  });
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Linkedin Link"
                    variant="standard"
                  />
                )}
              />

              <Autocomplete
                freeSolo
                fullWidth
                options={myDetails.github}
                inputValue={resumeData.github || ''}
                onInputChange={(event, newValue) => {
                  setResumeData({
                    ...resumeData,
                    github: newValue
                  });
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Github Link"
                    variant="standard"
                  />
                )}
              />

            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h3>Education Details</h3>

            <div className="p-3 row">

              <TextField
                label="Bachelor's Degree"
                variant="standard"
                value={resumeData.degree || ''}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    degree: e.target.value
                  })
                }
              />

              <TextField
                label="College/University"
                variant="standard"
                value={resumeData.college || ''}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    college: e.target.value
                  })
                }
              />

              <TextField
                label="Year of Graduation"
                variant="standard"
                value={resumeData.year || ''}
                onChange={(e) =>
                  setResumeData({
                    ...resumeData,
                    year: e.target.value
                  })
                }
              />

            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <p>
              Our AI will generate Skills & Summary according to your job role.
              Once the form gets submitted, user won't get the chance to update
              the resume details. If you want to proceed please click the
              <b> Generate AI Skill & Summary </b>
              button to submit.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  // Generate skills and summary
  const generateSkillsandSummary = () => {

    setResumeData((prev) => ({
      ...prev,
      skills: jobSkills[prev.job] || [],
      summary: summaries[prev.job] || ''
    }));

    handleNext();
  };

  // Save resume
  const handleAddresume = async () => {

    const {
      fullName, location, job, email, phone, linkedin, github,
      degree, college, year, skills, summary
    } = resumeData;

    if (
      fullName && location && job && email && phone &&
      linkedin && github && degree && college && year &&
      skills && summary
    ) {

      try {

        const response = await saveResumeAPI(resumeData);

        console.log("API Response:", response);

        if (!response) {
          toast.error("API response is empty. Check allAPI.js");
          return;
        }

        if (response.status === 201) {

          const resumeId = response.data.id;

          toast.success("Resume created");

          setTimeout(() => {
            navigate(`/view/${resumeId}`);
          }, 2000);

        } else {
          toast.error("Resume not saved");
        }

      } catch (error) {

        console.log("Save Resume Error:", error);

        toast.error("Something went wrong while saving resume");

      }

    } else {
      toast.info("Please fill all details");
    }
  };

  return (
    <>
      <Box sx={{ width: '100%' }}>

        <Stepper activeStep={activeStep}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        {activeStep === steps.length ? (

          <React.Fragment>

            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>

              <Box sx={{ flex: '1 1 auto' }} />

              <Button onClick={handleAddresume}>
                Finish
              </Button>

            </Box>

          </React.Fragment>

        ) : (

          <React.Fragment>

            <Typography sx={{ mt: 2, mb: 1 }}>
              Step {activeStep + 1}
            </Typography>

            <Box>
              {renderStepContent(activeStep)}
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>

              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>

              <Box sx={{ flex: '1 1 auto' }} />

              {activeStep === steps.length - 1 ? (

                <Button onClick={generateSkillsandSummary}>
                  Generate AI skills & summary
                </Button>

              ) : (

                <Button onClick={handleNext}>
                  Next
                </Button>

              )}

            </Box>

          </React.Fragment>

        )}

      </Box>
    </>
  );
}

export default Userinputs;
