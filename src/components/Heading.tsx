import React, { useEffect } from 'react';
import type { RootState } from '..//stores';
import { useSelector, useDispatch, shallowEqual } from 'react-redux';
import { actions } from '../stores/sliceCounter';

const Heading = () => {
  const { count } = useSelector((state: RootState) => ({ count: state.counter.value}), shallowEqual);
  const dispatch = useDispatch()

  useEffect(() => {
    console.log("useEffect 1", count);
  }, [count]);

  console.log("RENDER 1");

  return (
    <div>
      <div>
        <button
          aria-label="Increment value"
          onClick={() => dispatch(actions.increment())}
        >
          Increment
        </button>
        <span>{count}</span>
        <button
          aria-label="Decrement value"
          onClick={() => dispatch(actions.decrement())}
        >
          Decrement
        </button>
      </div>
    </div>
  )
};

export default Heading;
