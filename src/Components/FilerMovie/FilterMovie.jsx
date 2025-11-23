import { useRef } from "react";
import Form from "react-bootstrap/Form";
import Button  from "react-bootstrap/Button";
import './FilterMovie.css';

const FilterMovie = ({ setTitleFilter, setRateFilter }) => {
  const titleRef = useRef(); // Ref for title input
  const rateRef = useRef(); // Ref for rating input

  const handleFilter = () => {
    setTitleFilter(titleRef.current.value);
    setRateFilter(Number(rateRef.current.value));
  };

  return (
    <Form className="filter-form">
      <Form.Control
        type="text"
        ref={titleRef}
        placeholder="Search by title"
        onInput={handleFilter} // Filters when typing
      />
      <Form.Control
        type="number"
        ref={rateRef}
        placeholder="Search by rating"
        onInput={handleFilter} // Filters when rating changes
      />
      <Button variant="primary" onClick={handleFilter}>
        Apply Filters
      </Button>
    </Form>
  );
};

export default FilterMovie;
