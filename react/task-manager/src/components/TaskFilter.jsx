import { ButtonGroup, Button } from '@mui/material';

const TaskFilter = ({ filter, setFilter }) => {
  return (
    <ButtonGroup fullWidth sx={{ my: 2 }}>
      {['All', 'Completed', 'Pending'].map(type => (
        <Button
          key={type}
          variant={filter === type ? 'contained' : 'outlined'}
          onClick={() => setFilter(type)}
        >
          {type}
        </Button>
      ))}
    </ButtonGroup>
  );
};

export default TaskFilter;
