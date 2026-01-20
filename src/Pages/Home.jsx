import React, { useEffect } from "react";
import { addCars, deleteCars, editCars, getCars } from "../services/allAPI";
import { useState } from "react";
import Card from "react-bootstrap/Card";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import TextField from "@mui/material/TextField";

const Home = () => {
  const [inputVal, setInputVal] = useState({
    brand: "",
    model: "",
    color: "",
  });
  const [carData, setCarData] = useState([]);
  const [editData, setEditData] = useState({
    brand: "",
    model: "",
    color: "",
  });
  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    try {
      let apiResponse = await getCars();
      if (apiResponse.status == 200) {
        setCarData(apiResponse.data);
      } else {
        alert("Error Occurred");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const addClick = async () => {
    try {
      let apiResponse = await addCars(inputVal);
      if (apiResponse.status == 201) {
        alert("Successfully Added");
        getData();
      } else {
        alert("Error Occurred");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await deleteCars(id);
      if ((apiResponse.status = 200)) {
        alert(" Successfully Deleted");
        getData();
      } else {
        alert("Error Occurred");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const onEditClick = async () => {
    try {
      let apiResponse = await editCars(editData.id, editData);
      if (apiResponse.status == 200) {
        getData();
        handleClose();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <h1 className="text-center">Cars Details</h1>
      <div className="d-flex flex-column align-items-center justify-content-center bg-dark p-5 my-2">
        <input
          onChange={(e) => setInputVal({ ...inputVal, brand: e.target.value })}
          value={carData.brand}
          className="form-control w-25 my-2"
          placeholder="Enter Brand Name..."
          type="text"
        />
        <input
          onChange={(e) => setInputVal({ ...inputVal, model: e.target.value })}
          value={carData.model}
          className="form-control w-25  my-2"
          placeholder="Enter Model..."
          type="text"
        />
        <input
          onChange={(e) => setInputVal({ ...inputVal, color: e.target.value })}
          value={carData.color}
          className="form-control w-25  my-2"
          placeholder="Enter Colour..."
          type="text"
        />

        <button
          onClick={addClick}
          className="my-3 btn btn-success px-4 fw-bold"
        >
          Add{" "}
        </button>
      </div>
      {carData.length > 0 ? (
        <div className="d-flex  gap-4">
          {carData.map((eachPhone, index) => (
            <Card style={{ width: "18rem" }} key={index}>
              <Card.Img variant="top" src="src\assets\pexels-photos.jpg" />
              <Card.Body>
                <Card.Title className="fw-bold">{eachPhone.brand}</Card.Title>
                <Card.Text className="fw-semibold">{eachPhone.model}</Card.Text>
                <Card.Text className="fw-semibold">
                  {eachPhone.color}
                </Card.Text>
                <div className="d-flex justify-content-around">
                  <button
                    onClick={() => {
                      setEditData(eachPhone);
                      handleOpen();
                    }}
                    className="px-4 fw-semibold btn btn-warning"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDeleteClick(eachPhone.id)}
                    className="px-3 fw-semibold btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </Card.Body>
            </Card>
          ))}
        </div>
      ) : (
        <h1>No Cars Details added</h1>
      )}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <TextField
            onChange={(e) =>
              setEditData({ ...editData, brand: e.target.value })
            }
            value={editData.brand}
            id="filled-basic"
            label="Filled"
            variant="filled"
          />
          <TextField
            onChange={(e) => setEditData({ ...editData, model: e.target.value })}
            value={editData.model}
            id="filled-basic"
            label="Filled"
            variant="filled"
          />
          <TextField
            onChange={(e) =>
              setEditData({ ...editData, color: e.target.value })
            }
            value={editData.color}
            id="filled-basic"
            label="Filled"
            variant="filled"
          />
          <button onClick={onEditClick} className="btn btn-dark">
            Edit
          </button>
        </Box>
      </Modal>
    </>
  );
};

export default Home;
