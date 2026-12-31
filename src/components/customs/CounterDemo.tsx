'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { decrement, increment, incrementByAmount, reset } from '../../store/slices/counterSlice';
import type { AppDispatch, RootState } from '../../store/store';

export default function CounterDemo() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();
  const [amount, setAmount] = useState(0);

  return (
    <Card className="max-w-md mx-auto my-12 shadow-md">
      <CardHeader>
        <CardTitle className="font-sans">Redux Counter Demo</CardTitle>
        <CardDescription className="font-sans">
          A simple example using Redux Toolkit and local state
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 font-sans">
        {/* Count Display */}
        <div className="text-center text-5xl font-bold">{count}</div>

        {/* Increment / Decrement / Reset Buttons */}
        <div className="flex justify-center gap-4 flex-wrap">
          <Button
            variant="outline"
            size="icon"
            className="w-10 h-10 text-xl"
            onClick={() => dispatch(decrement())}
          >
            -
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="w-10 h-10 text-xl"
            onClick={() => dispatch(increment())}
          >
            +
          </Button>
          <Button
            variant="destructive"
            className="px-4 h-10 text-sm"
            onClick={() => dispatch(reset())}
          >
            Reset
          </Button>
        </div>

        {/* Add Amount Section */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="w-24 text-center"
          />
          <Button onClick={() => dispatch(incrementByAmount(amount))}>Add Amount</Button>
        </div>
      </CardContent>
    </Card>
  );
}
